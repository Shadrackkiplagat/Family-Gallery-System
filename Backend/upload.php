<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

include 'db.php';

$uploadDir = "uploads/";
$responsePhotos = [];

if (!empty($_FILES['images']['name'][0])) {
    foreach ($_FILES['images']['name'] as $key => $name) {
        $tmpName = $_FILES['images']['tmp_name'][$key];
        $fileName = time() . "_" . basename($name);
        $filePath = $uploadDir . $fileName;

        if (move_uploaded_file($tmpName, $filePath)) {
            // Save info to DB
            $stmt = $conn->prepare("INSERT INTO photos (name, image_url) VALUES (?, ?)");
            $stmt->bind_param("ss", $name, $filePath);
            $stmt->execute();
            $photoId = $stmt->insert_id;

            // Add to response
            $responsePhotos[] = [
                "id" => $photoId,
                "name" => $name,
                "image_url" => $filePath,
                "uploaded_at" => date("Y-m-d H:i:s")
            ];
        }
    }

    echo json_encode(["status" => "success", "photos" => $responsePhotos]);
} else {
    echo json_encode(["status" => "error", "message" => "No files uploaded"]);
}

$conn->close();
?>
