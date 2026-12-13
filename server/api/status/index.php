<?php
// Sprawdza wdrożone projekty najwyżej raz na godzinę; wynik w pamięci podręcznej na dysku.
ini_set('display_errors', '0');
require dirname(__DIR__, 2) . '/_lib/headers.php';
send_security_headers('application/json; charset=utf-8');
header('Cache-Control: no-store');

$sites = json_decode((string) @file_get_contents(__DIR__ . '/sites.json'), true) ?: [];
$cacheDir = dirname(__DIR__, 2) . '/_data';
$cache = $cacheDir . '/status.json';
$ttl = 3600;

if (is_file($cache) && time() - filemtime($cache) < $ttl) { readfile($cache); exit; }
@mkdir($cacheDir, 0755, true);
$lock = fopen($cacheDir . '/status.lock', 'c');
if ($lock && !flock($lock, LOCK_EX | LOCK_NB)) {
    if (is_file($cache)) { readfile($cache); exit; }
    flock($lock, LOCK_EX);
}

$result = ['checkedAt' => time(), 'sites' => []];
$mh = curl_multi_init(); $handles = [];
foreach ($sites as $url) {
    $ch = curl_init($url);
    curl_setopt_array($ch, [CURLOPT_NOBODY => false, CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_MAXREDIRS => 3, CURLOPT_TIMEOUT => 10, CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_USERAGENT => 'portfolio-status/1.0', CURLOPT_RANGE => '0-2047']);
    curl_multi_add_handle($mh, $ch); $handles[$url] = $ch;
}
do { $s = curl_multi_exec($mh, $running); if ($running) curl_multi_select($mh, 1.0); } while ($running && $s === CURLM_OK);
foreach ($handles as $url => $ch) {
    $code = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    $ms = (int) round(curl_getinfo($ch, CURLINFO_TOTAL_TIME) * 1000);
    $ok = $code >= 200 && $code < 400;
    $result['sites'][$url] = ['state' => !$ok ? 'down' : ($ms > 3000 ? 'slow' : 'up'), 'code' => $code, 'ms' => $ok ? $ms : null];
    curl_multi_remove_handle($mh, $ch);
}
curl_multi_close($mh);
$json = json_encode($result, JSON_UNESCAPED_SLASHES);
$tmp = $cache . '.tmp'; file_put_contents($tmp, $json); rename($tmp, $cache);
if ($lock) { flock($lock, LOCK_UN); fclose($lock); }
echo $json;
