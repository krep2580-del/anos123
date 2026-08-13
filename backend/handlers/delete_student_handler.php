<?php
require_once '../includes/db_connect.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = $_POST['id'] ?? '';
    
    if ($id) {
        $response = callApi('delete_student.php', 'POST', ['id' => $id]);
        
        if (isset($response['success']) && $response['success']) {
            header("Location: ../students.php?msg=" . urlencode($response['message']));
        } else {
            header("Location: ../students.php?error=" . urlencode($response['message'] ?? 'Failed to delete student.'));
        }
        exit;
    }
}
header("Location: ../students.php");
?>
