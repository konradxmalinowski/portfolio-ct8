<?php
require __DIR__ . '/_lib/serve.php';
$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
if ($path !== '/' && $path !== '/index.php') {
    // Nieznana ścieżka, jeśli serwer skierował ją tutaj.
    send_security_headers();
    http_response_code(404);
    readfile(__DIR__ . '/404/page.html');
    exit;
}
serve_page(__DIR__);
