<?php
/**
 * BECC Academy contact form handler.
 * Receives JSON from the Contact page and emails it to info@beccacademy.com.
 */

declare(strict_types=1);

const TO_EMAIL = 'info@beccacademy.com';
const FROM_EMAIL = 'no-reply@beccacademy.com';
const MIN_FILL_SECONDS = 3;      // humans take longer than this to fill the form
const MAX_PER_HOUR = 5;          // submissions allowed per IP address per hour

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond(int $status, bool $ok, string $message): void
{
    http_response_code($status);
    echo json_encode(['ok' => $ok, 'message' => $message]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, false, 'Sorry, something went wrong. Please try again or email us at info@beccacademy.com.');
}

// Only accept requests from our own site
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && !preg_match('#^https?://(www\.)?beccacademy\.com$#i', $origin)) {
    respond(403, false, 'Sorry, something went wrong. Please try again or email us at info@beccacademy.com.');
}

$raw = file_get_contents('php://input', false, null, 0, 20000);
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    respond(400, false, 'Sorry, something went wrong. Please try again or email us at info@beccacademy.com.');
}

$clean = static fn ($value): string => trim(str_replace(["\r", "\0"], '', (string) ($value ?? '')));

$name = $clean($data['name'] ?? '');
$email = $clean($data['email'] ?? '');
$phone = $clean($data['phone'] ?? '');
$subject = $clean($data['subject'] ?? '');
$message = trim(str_replace("\0", '', (string) ($data['message'] ?? '')));
$honeypot = $clean($data['website'] ?? '');
$startedAt = (int) ($data['startedAt'] ?? 0);

// Spam checks: hidden field filled in, or form sent too fast. Pretend success so bots move on.
$elapsed = (int) floor(microtime(true) * 1000) - $startedAt;
if ($honeypot !== '' || $startedAt <= 0 || $elapsed < MIN_FILL_SECONDS * 1000) {
    respond(200, true, 'Your message has been sent. Thank you!');
}

// Validation (mirrors the checks on the page)
$len = static fn (string $s): int => function_exists('mb_strlen') ? mb_strlen($s) : strlen($s);
if ($len($name) < 2 || $len($name) > 100) {
    respond(422, false, 'Please enter your name (2 to 100 characters).');
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || str_contains($email, "\n")) {
    respond(422, false, 'That email address does not look right. Please check it.');
}
if ($phone !== '' && !preg_match('/^[0-9+\-\s()]{6,30}$/', $phone)) {
    respond(422, false, 'That phone number does not look right. Please check it.');
}
if ($len($subject) < 5 || $len($subject) > 200) {
    respond(422, false, 'Please enter a subject (5 to 200 characters).');
}
if ($len($message) < 10 || $len($message) > 1000) {
    respond(422, false, 'Please enter a message (10 to 1000 characters).');
}
foreach ([$name, $subject] as $field) {
    if (str_contains($field, "\n")) {
        respond(422, false, 'Your message has some characters we could not read. Please remove them and try again.');
    }
}

// Simple rate limit per IP address
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/becc_contact_' . hash('sha256', $ip);
$now = time();
$recent = [];
if (is_file($rateFile)) {
    $recent = array_filter(
        array_map('intval', explode(',', (string) file_get_contents($rateFile))),
        static fn (int $t): bool => $t > $now - 3600
    );
}
if (count($recent) >= MAX_PER_HOUR) {
    respond(429, false, 'You have sent a few messages already. Please wait a little, or email us at info@beccacademy.com.');
}
$recent[] = $now;
@file_put_contents($rateFile, implode(',', $recent), LOCK_EX);

// Build and send the email
$body = "New message from the BECC Academy website contact form\n\n"
    . "Name: {$name}\n"
    . "Email: {$email}\n"
    . 'Phone: ' . ($phone !== '' ? $phone : 'Not given') . "\n"
    . "Subject: {$subject}\n\n"
    . "Message:\n{$message}\n\n"
    . '---' . "\n"
    . 'Sent: ' . date('Y-m-d H:i:s T') . "\n"
    . "IP: {$ip}\n";

$encodedSubject = '=?UTF-8?B?' . base64_encode('Website enquiry: ' . $subject) . '?=';
$encodedName = '=?UTF-8?B?' . base64_encode($name) . '?=';
$headers = implode("\r\n", [
    'From: BECC Academy Website <' . FROM_EMAIL . '>',
    "Reply-To: {$encodedName} <{$email}>",
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: BECC-Website',
]);

$sent = mail(TO_EMAIL, $encodedSubject, $body, $headers, '-f' . FROM_EMAIL);

if (!$sent) {
    respond(500, false, 'Sorry, your message could not be sent. Please email us at info@beccacademy.com.');
}

respond(200, true, 'Your message has been sent. Thank you!');
