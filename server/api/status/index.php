<?php
// Status API. Checks the sites at most once every 5 minutes (any visit or the scheduled
// GitHub ping can trigger it), keeps 24 h of raw samples and 90 days of daily totals.
ini_set('display_errors', '0');
require dirname(__DIR__, 2) . '/_lib/headers.php';
send_security_headers('application/json; charset=utf-8');
header('Cache-Control: no-store');

$sites = json_decode((string) @file_get_contents(__DIR__ . '/sites.json'), true) ?: [];
$dir = dirname(__DIR__, 2) . '/_data';
$cache = $dir . '/status.json';
$histFile = $dir . '/history.json';
$ttl = 300;

if (is_file($cache) && time() - filemtime($cache) < $ttl) { readfile($cache); exit; }
@mkdir($dir, 0755, true);
$lock = fopen($dir . '/status.lock', 'c');
if ($lock && !flock($lock, LOCK_EX | LOCK_NB)) {
    if (is_file($cache)) { readfile($cache); exit; }
    flock($lock, LOCK_EX);
}

$now = time();
$mh = curl_multi_init(); $handles = [];
foreach ($sites as $url) {
    $ch = curl_init($url);
    curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => true, CURLOPT_MAXREDIRS => 3,
        CURLOPT_TIMEOUT => 10, CURLOPT_CONNECTTIMEOUT => 5, CURLOPT_USERAGENT => 'portfolio-status/2.0',
        CURLOPT_RANGE => '0-2047', CURLOPT_CERTINFO => true]);
    curl_multi_add_handle($mh, $ch); $handles[$url] = $ch;
}
do { $s = curl_multi_exec($mh, $running); if ($running) curl_multi_select($mh, 1.0); } while ($running && $s === CURLM_OK);

$hist = json_decode((string) @file_get_contents($histFile), true) ?: [];
$allInc = [];
$out = ['checkedAt' => $now, 'interval' => $ttl, 'overall' => 'operational', 'sites' => []];
$today = gmdate('Y-m-d', $now);

foreach ($handles as $url => $ch) {
    $code = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    $ms = (int) round(curl_getinfo($ch, CURLINFO_TOTAL_TIME) * 1000);
    $ok = $code >= 200 && $code < 400;
    $sslDays = null;
    $ci = curl_getinfo($ch, CURLINFO_CERTINFO);
    if (is_array($ci) && isset($ci[0]['Expire date'])) {
        $exp = strtotime($ci[0]['Expire date']);
        if ($exp) $sslDays = (int) floor(($exp - $now) / 86400);
    }
    curl_multi_remove_handle($mh, $ch);

    $h = $hist[$url] ?? ['recent' => [], 'days' => []];
    $h['recent'][] = [$now, $ok ? $ms : null];
    $h['recent'] = array_values(array_filter($h['recent'], fn($r) => $r[0] > $now - 86400));
    $d = $h['days'][$today] ?? [0, 0, 0];
    $d[0]++; if ($ok) { $d[1]++; $d[2] += $ms; }
    $h['days'][$today] = $d;
    ksort($h['days']);
    $h['days'] = array_slice($h['days'], -90, null, true);
    $inc = $h['incidents'] ?? [];
    $last = count($inc) - 1;
    $open = $last >= 0 && $inc[$last][1] === null;
    if (!$ok && !$open) $inc[] = [$now, null, $code];
    elseif ($ok && $open) $inc[$last][1] = $now;
    $h['incidents'] = array_values(array_filter(array_slice($inc, -20), fn($i) => ($i[1] ?? $now) > $now - 90 * 86400));
    foreach ($h['incidents'] as $i) $allInc[] = ['url' => $url, 'start' => $i[0], 'end' => $i[1], 'code' => $i[2]];
    $hist[$url] = $h;

    $up24 = count($h['recent']) ? count(array_filter($h['recent'], fn($r) => $r[1] !== null)) / count($h['recent']) : null;
    $sum = function (int $n) use ($h) { $t = 0; $o = 0; foreach (array_slice($h['days'], -$n) as $v) { $t += $v[0]; $o += $v[1]; } return $t ? $o / $t : null; };
    $okMs = array_values(array_filter(array_map(fn($r) => $r[1], $h['recent']), fn($v) => $v !== null));
    sort($okMs);
    $p = fn($q) => $okMs ? $okMs[(int) floor((count($okMs) - 1) * $q)] : null;
    $state = !$ok ? 'down' : ($ms > 3000 ? 'slow' : 'up');
    if ($state === 'down') $out['overall'] = 'down';
    elseif ($state === 'slow' && $out['overall'] === 'operational') $out['overall'] = 'degraded';

    $days = [];
    foreach ($h['days'] as $date => $v) $days[] = ['d' => $date, 'u' => $v[0] ? $v[1] / $v[0] : null, 'ms' => $v[1] ? (int) round($v[2] / $v[1]) : null];
    $out['sites'][$url] = ['state' => $state, 'code' => $code, 'ms' => $ok ? $ms : null, 'sslDays' => $sslDays,
        'uptime' => ['24h' => $up24, '7d' => $sum(7), '90d' => $sum(90)],
        'p50' => $p(0.5), 'p95' => $p(0.95), 'days' => $days, 'recent' => $h['recent']];
}
curl_multi_close($mh);
usort($allInc, fn($a, $b) => $b['start'] <=> $a['start']);
$out['incidents'] = array_slice($allInc, 0, 15);

$w = function ($file, $data) { $tmp = $file . '.tmp'; file_put_contents($tmp, $data); rename($tmp, $file); };
$w($histFile, json_encode($hist, JSON_UNESCAPED_SLASHES));
$json = json_encode($out, JSON_UNESCAPED_SLASHES);
$w($cache, $json);
if ($lock) { flock($lock, LOCK_UN); fclose($lock); }
echo $json;
