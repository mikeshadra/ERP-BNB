<?php
// Usage:  php set-domain.php https://www.yourdomain.co.ke
// Replaces the placeholder domain in every page, the sitemap and robots.txt.
// If you change domain later:  php set-domain.php https://new.com https://old.com
$to   = rtrim($argv[1] ?? '', '/');
$from = rtrim($argv[2] ?? 'https://www.example.com', '/');
if (!preg_match('#^https?://[^\s/]+$#', $to)) { exit("Usage: php set-domain.php https://www.yourdomain.co.ke\n"); }
$n = 0;
foreach (glob(__DIR__ . '/*.{html,xml,txt}', GLOB_BRACE) as $f) {
    $s = file_get_contents($f); $t = str_replace($from, $to, $s, $c);
    if ($c) { file_put_contents($f, $t); $n += $c; }
}
echo "Replaced $n occurrence(s) of $from with $to\n";
