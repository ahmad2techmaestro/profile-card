<?php
// Optional server-side handler (needs PHP + MySQL hosting; GitHub Pages cannot run PHP).
// Not used by contact.html by default. Configure via environment variables:
//   CONTACT_DB_HOST, CONTACT_DB_USER, CONTACT_DB_PASS, CONTACT_DB_NAME
// Expected table: contact(firstname VARCHAR(60), lastname VARCHAR(60), email VARCHAR(120), message TEXT)

declare(strict_types=1);
header('Content-Type: text/plain; charset=utf-8');

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    exit('Method not allowed');
}

// Honeypot field used by contact.html
if (!empty($_POST['website'])) {
    exit('Sent Successfully...');
}

$clean = static fn(string $k, int $max): string =>
    mb_substr(trim(str_replace(["\r", "\n"], ' ', (string)($_POST[$k] ?? ''))), 0, $max);

$firstname = $clean('firstname', 60);
$lastname  = $clean('lastname', 60);
$email     = $clean('email', 120);
$message   = mb_substr(trim((string)($_POST['message'] ?? '')), 0, 2000);

if ($firstname === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($message) < 10) {
    http_response_code(422);
    exit('Please provide a name, a valid email and a message of at least 10 characters.');
}

$host = getenv('CONTACT_DB_HOST') ?: 'localhost';
$user = getenv('CONTACT_DB_USER') ?: '';
$pass = getenv('CONTACT_DB_PASS') ?: '';
$name = getenv('CONTACT_DB_NAME') ?: 'contact';

mysqli_report(MYSQLI_REPORT_OFF);
$conn = new mysqli($host, $user, $pass, $name);
if ($conn->connect_error) {
    error_log('contact.php DB connection failed: ' . $conn->connect_error);
    http_response_code(500);
    exit('Service temporarily unavailable.');
}

$stmt = $conn->prepare('INSERT INTO contact (firstname, lastname, email, message) VALUES (?, ?, ?, ?)');
$stmt->bind_param('ssss', $firstname, $lastname, $email, $message);
$ok = $stmt->execute();
$stmt->close();
$conn->close();

if (!$ok) {
    http_response_code(500);
    exit('Could not save your message.');
}
echo 'Sent Successfully...';
