<?php
header('Content-Type: application/json');
require 'db.php';

$input = json_decode(file_get_contents('php://input'), true);
if (!$input) {
    $input = $_POST;
}

$username = $input['username'] ?? '';
$password = $input['password'] ?? '';

if (empty($username) || empty($password)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Username and password are required."]);
    exit;
}

try {
    $stmt = $pdo->prepare("SELECT id, username, password, role FROM users WHERE username = :usr LIMIT 1");
    $stmt->execute([':usr' => $username]);
    $userRow = $stmt->fetch(PDO::FETCH_ASSOC);
    
    // Using password_verify() to check hashed password correctly
    if ($userRow && password_verify($password, $userRow['password'])) {
        echo json_encode(["success" => true, "message" => "Login successful", "role" => $userRow['role']]);
    } else {
        http_response_code(401);
        echo json_encode(["success" => false, "message" => "Invalid username or password"]);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Database error: " . $e->getMessage()]);
}
?>
