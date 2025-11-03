<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET");
header("Content-Type: application/json");

include 'db.php';

$sql = "SELECT id, name, image_url, liked, uploaded_at FROM photos ORDER BY uploaded_at DESC";
$result = $conn->query($sql);

$photos = [];

if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $row['liked'] = intval($row['liked']);
        $photos[] = $row;
    }
}

echo json_encode(["status" => "success", "photos" => $photos]);

$conn->close();
?>
