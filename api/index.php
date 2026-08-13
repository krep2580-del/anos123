<?php
require 'db.php';
echo "<h1>API Service Running!</h1>";
if (isset($pdo)) {
    echo "<p style='color:green;'>Database connection successful!</p>";
} else {
    echo "<p style='color:red;'>Database connection failed!</p>";
}

header("Content-Type: application/json");

echo json_encode([
    "status"=>"success",
    "message"=>"API Working"
]);