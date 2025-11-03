<?php
$host = "localhost";
$user = "root"; // change if necessary
$pass = "";     // change if you have a password
$dbname = "FamilyGallery";

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    die(json_encode([
        "status" => "error",
        "message" => "Database connection failed: " . $conn->connect_error
    ]));
}

// ---- Create default admin account if not exists ----
$adminUsername = "admin";
$adminEmail = "admin@familygallery.com"; // you can change this if you like
$adminPassword = password_hash("genzadmin", PASSWORD_DEFAULT);
$role = "admin";

$checkAdmin = $conn->prepare("SELECT * FROM users WHERE role = 'admin' LIMIT 1");
$checkAdmin->execute();
$result = $checkAdmin->get_result();

if ($result->num_rows === 0) {
    $stmt = $conn->prepare("INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("ssss", $adminUsername, $adminEmail, $adminPassword, $role);
    $stmt->execute();
}
?>
