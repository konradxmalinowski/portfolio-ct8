<?php
if (realpath($_SERVER["SCRIPT_FILENAME"] ?? "") === __FILE__) { http_response_code(404); exit; }
// Każdy katalog strony ma index.php, który dołącza ten plik i podaje page.html obok siebie.
require __DIR__ . '/headers.php';
function serve_page(string $dir): void {
    send_security_headers();
    header('Cache-Control: no-cache');
    $file = $dir . '/page.html';
    if (!is_file($file)) { http_response_code(404); $file = dirname(__DIR__) . '/404/page.html'; }
    readfile($file);
}
