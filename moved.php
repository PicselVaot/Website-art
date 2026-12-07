<?php
/*
 * Adresse introuvable (voir .htaccess) : si elle commence par l'ancienne adresse
 * d'une catégorie renommée (« anciens » dans sources/categories.json, compilés
 * dans anciennes-adresses.json par generate-media.js), redirection permanente
 * vers la nouvelle ; sinon, vraie page 404.
 *   /photo/nature → /photos/nature     /media/photo/x.webp → /media/photos/x.webp
 */
$map = json_decode((string) @file_get_contents(__DIR__ . '/anciennes-adresses.json'), true);
$map = is_array($map) ? $map : [];

$uri = $_SERVER['REQUEST_URI'] ?? '/';
$path = (string) parse_url($uri, PHP_URL_PATH);
$query = (string) parse_url($uri, PHP_URL_QUERY);
$parts = explode('/', ltrim($path, '/'));
$i = ($parts[0] ?? '') === 'media' ? 1 : 0;

if (isset($parts[$i]) && is_string($map[$parts[$i]] ?? null)) {
    $parts[$i] = $map[$parts[$i]];
    header('Location: https://art.picselvaot.fr/' . implode('/', $parts) . ($query !== '' ? "?$query" : ''), true, 301);
    exit;
}

http_response_code(404);
header('Content-Type: text/html; charset=utf-8');
readfile(__DIR__ . '/404.html');
