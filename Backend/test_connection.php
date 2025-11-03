<?php
include "db.php";

if ($conn) {
    echo json_encode(["status" => "success", "message" => "Connected to FamilyGallery database successfully"]);
} else {
    echo json_encode(["status" => "error", "message" => "Failed to connect to database"]);
}
?>
