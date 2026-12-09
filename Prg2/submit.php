<?php
// Server-side validation + JSON response.
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}

function clean($key) {
    return trim(strip_tags($_POST[$key] ?? ''));
}

$name       = clean('name');
$usn        = strtoupper(clean('usn'));
$department = clean('department');
$section    = strtoupper(clean('section'));
$email      = clean('email');
$phone      = clean('phone');

$errors = [];

if ($name === '' || !preg_match("/^[A-Za-z][A-Za-z .'-]{1,59}$/", $name))
    $errors['name'] = 'Enter a valid full name.';
if (!preg_match('/^[1-9][A-Z]{2}\d{2}[A-Z]{2}\d{3}$/', $usn))
    $errors['usn'] = 'Enter a valid USN, e.g. 1RV23CS001.';
if ($department === '')
    $errors['department'] = 'Select a department.';
if (!in_array($section, ['A', 'B', 'C', 'D'], true))
    $errors['section'] = 'Select a section.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL))
    $errors['email'] = 'Enter a valid email address.';
if (!preg_match('/^[6-9]\d{9}$/', $phone))
    $errors['phone'] = 'Enter a valid 10-digit phone number.';

if ($errors) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Check the highlighted fields.', 'errors' => $errors]);
    exit;
}

// Optional: keep a simple log (many cloud hosts have a read-only filesystem; failure is ignored).
$record = [date('c'), $name, $usn, $department, $section, $email, $phone];
@file_put_contents(__DIR__ . '/registrations.csv', implode(',', array_map(function ($v) {
    return '"' . str_replace('"', '""', $v) . '"';
}, $record)) . PHP_EOL, FILE_APPEND | LOCK_EX);

date_default_timezone_set('Asia/Kolkata');

echo json_encode([
    'success' => true,
    'data' => [
        'ref'        => 'REG-' . strtoupper(substr(md5($usn . microtime()), 0, 8)),
        'time'       => date('d M Y, h:i A'),
        'name'       => $name,
        'usn'        => $usn,
        'department' => $department,
        'section'    => $section,
        'email'      => $email,
        'phone'      => $phone,
    ],
]);
