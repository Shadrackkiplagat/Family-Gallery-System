<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

$allowed_origin = "http://localhost:5178"; 
header("Access-Control-Allow-Origin:$allowed_origin");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

include "db.php";

$data = json_decode(file_get_contents("php://input"));

$username = trim($data->username ?? '');
$email = trim($data->email ?? '');
$password = trim($data->password ?? '');

if (!$username || !$email || !$password) {
    echo json_encode(["status" => "error", "message" => "All fields are required"]);
    exit;
}

// Validate email format
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(["status" => "error", "message" => "Invalid email address"]);
    exit;
}

$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

// Check if email or username already exists
$check = $conn->prepare("SELECT * FROM users WHERE email=? OR username=?");
$check->bind_param("ss", $email, $username);
$check->execute();
$result = $check->get_result();

if ($result->num_rows > 0) {
    echo json_encode(["status" => "error", "message" => "Username or email already registered"]);
} else {
    // Generate a password reset token now (optional, helps future reset feature)
    $reset_token = bin2hex(random_bytes(16));
    
$stmt = $conn->prepare("INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, 'user')");
$stmt->bind_param("sss", $username, $email, $hashedPassword);


    if ($stmt->execute()) {
        echo json_encode(["status" => "success", "message" => "User registered successfully"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Registration failed"]);
    }
}

$conn->close();
?>
