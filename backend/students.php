<?php 
require_once 'includes/db_connect.php';
include_once 'includes/header.php'; 

$response = callApi('get_students.php');
$students = [];
$errorMsg = '';

if (isset($response['status']) && $response['status'] === 'success') {
    $students = $response['data'];
} else {
    $errorMsg = $response['message'] ?? 'Failed to connect to API.';
}
?>

<div class="d-flex justify-content-between align-items-center mb-4">
    <h2 class="text-white">Student Management</h2>
    <?php if (isset($_SESSION['role']) && $_SESSION['role'] === 'admin'): ?>
        <a href="student_form.php" class="btn btn-primary">+ Add Student</a>
    <?php endif; ?>
</div>

<?php
// แสดง Flash Message (ถ้ามี)
if (isset($_GET['msg'])) {
    echo '<div class="alert alert-success alert-dismissible fade show" role="alert">' . 
         htmlspecialchars($_GET['msg']) . 
         '<button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>';
}
if (isset($_GET['error'])) {
    echo '<div class="alert alert-danger alert-dismissible fade show" role="alert">' . 
         htmlspecialchars($_GET['error']) . 
         '<button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>';
}
?>

<div class="card shadow">
    <div class="card-body">
        <?php if ($errorMsg): ?>
            <div class="alert alert-danger"><?php echo htmlspecialchars($errorMsg); ?></div>
        <?php else: ?>
            <div class="table-responsive">
                <table class="table table-hover align-middle">
                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email / Phone</th>
                        <th>Department</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <?php if (empty($students)): ?>
                        <tr><td colspan="6" class="text-center">No students found.</td></tr>
                    <?php else: ?>
                        <?php foreach ($students as $stu): ?>
                            <tr>
                                <td><?php echo htmlspecialchars($stu['id']); ?></td>
                                <td><?php echo htmlspecialchars($stu['first_name']); ?></td>
                                <td><?php echo htmlspecialchars($stu['last_name']); ?></td>
                                <td>
                                    <?php echo htmlspecialchars($stu['email']); ?><br>
                                    <small class="text-muted"><?php echo htmlspecialchars($stu['phone'] ?? '-'); ?></small>
                                </td>
                                <td><?php echo htmlspecialchars($stu['department_name'] ?? 'N/A'); ?></td>
                                <td>
                                    <?php 
                                    $status = $stu['status'] ?? 'pending';
                                    if ($status === 'approved') echo '<span class="badge bg-success">Approved</span>';
                                    elseif ($status === 'rejected') echo '<span class="badge bg-danger">Rejected</span>';
                                    else echo '<span class="badge bg-warning text-dark">Pending</span>';
                                    ?>
                                </td>
                                <td>
                                    <?php if (isset($_SESSION['role']) && $_SESSION['role'] === 'admin'): ?>
                                        <?php if ($status === 'pending'): ?>
                                            <button type="button" class="btn btn-sm btn-success update-status-btn" data-id="<?php echo $stu['id']; ?>" data-status="approved">Approve</button>
                                            <button type="button" class="btn btn-sm btn-danger update-status-btn" data-id="<?php echo $stu['id']; ?>" data-status="rejected">Reject</button>
                                        <?php endif; ?>
                                        <a href="student_form.php?id=<?php echo urlencode($stu['id']); ?>" class="btn btn-sm btn-warning">Edit</a>
                                        <form action="handlers/delete_student_handler.php" method="POST" class="d-inline" onsubmit="return confirm('Are you sure you want to delete this student?');">
                                            <input type="hidden" name="id" value="<?php echo htmlspecialchars($stu['id']); ?>">
                                            <button type="submit" class="btn btn-sm btn-outline-danger">Del</button>
                                        </form>
                                    <?php else: ?>
                                        <span class="text-muted"><i class="fas fa-ban"></i> View Only</span>
                                    <?php endif; ?>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                    <?php endif; ?>
                </tbody>
            </table>
            </div>
        <?php endif; ?>
    </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.update-status-btn').forEach(btn => {
        btn.addEventListener('click', async function() {
            const studentId = this.getAttribute('data-id');
            const newStatus = this.getAttribute('data-status');
            
            if (confirm(`Are you sure you want to ${newStatus} this application?`)) {
                try {
                    const response = await fetch('handlers/update_status.php', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: `id=${studentId}&status=${newStatus}`
                    });
                    const result = await response.json();
                    if (result.success) {
                        location.reload();
                    } else {
                        alert('Error: ' + result.message);
                    }
                } catch (err) {
                    alert('Error communicating with server.');
                }
            }
        });
    });
});
</script>

<?php include_once 'includes/footer.php'; ?>
