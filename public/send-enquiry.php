<?php
// Receives the enquiry form and emails it to Limaz. Works on Plesk/PHP hosting.
header('Content-Type: application/json');

$TO   = 'info@limaz.in';          // where enquiries go
$FROM = 'no-reply@limaz.in';      // must be an address on your domain

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo '{"ok":false}'; exit; }
if (!empty($_POST['website'])) { echo '{"ok":true}'; exit; } // spam bot

$clean = fn($k) => trim(str_replace(["\r", "\n"], ' ', strip_tags($_POST[$k] ?? '')));
$name    = $clean('name');
$mobile  = $clean('mobile');
$email   = filter_var($_POST['email'] ?? '', FILTER_VALIDATE_EMAIL) ?: '';
$product = $clean('product');
$message = trim(strip_tags($_POST['message'] ?? ''));

if ($name === '' || $mobile === '' || $message === '') { http_response_code(422); echo '{"ok":false}'; exit; }

$body = "New enquiry from limaz.in\n\n"
      . "Name: $name\nMobile: $mobile\nEmail: $email\nProduct: $product\n\nMessage:\n$message\n";
$headers = "From: Limaz Website <$FROM>\r\n" . ($email ? "Reply-To: $email\r\n" : '') . "Content-Type: text/plain; charset=UTF-8\r\n";

$ok = mail($TO, "New Enquiry: $name ($product)", $body, $headers);
http_response_code($ok ? 200 : 500);
echo json_encode(['ok' => $ok]);
