<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

include 'db.php';

$data = json_decode(file_get_contents("php://input"), true);

if (isset($data['id']) && isset($data['liked'])) {
    $id = intval($data['id']);
    $liked = intval($data['liked']);

    $stmt = $conn->prepare("UPDATE photos SET liked = ? WHERE id = ?");
    $stmt->bind_param("ii", $liked, $id);

    if ($stmt->execute()) {
        echo json_encode(["status" => "success"]);
    } else {
        echo json_encode(["status" => "error", "message" => $stmt->error]);
    }

    $stmt->close();
    $conn->close();
} else {
    echo json_encode(["status" => "error", "message" => "Invalid input."]);
}
?>
