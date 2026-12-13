<?php
if (realpath($_SERVER["SCRIPT_FILENAME"] ?? "") === __FILE__) { http_response_code(404); exit; }
// nginx na ct8 ignoruje Header z .htaccess, więc nagłówki wysyła PHP.
function send_security_headers(string $type = 'text/html; charset=utf-8'): void {
    header('Strict-Transport-Security: max-age=31536000');
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: DENY');
    header('Referrer-Policy: strict-origin-when-cross-origin');
    header('Permissions-Policy: camera=(), microphone=(), geolocation=()');
    header("Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self'; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'");
    header('Content-Type: ' . $type);
}
