<?php 
require_once 'includes/db_connect.php';
include_once 'includes/header.php'; 

// เรียก API เพื่อดึงสถิติ
$stats = callApi('get_dashboard_stats.php');
$totalStudents = 0;
$departmentLabels = [];
$departmentData = [];

if (isset($stats['status']) && $stats['status'] === 'success') {
    $totalStudents = $stats['data']['total_students'];
    foreach ($stats['data']['by_department'] as $dept) {
        $departmentLabels[] = $dept['department_name'] ?: 'Unknown';
        $departmentData[] = $dept['count'];
    }
}
?>

<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

<h2 class="mb-4 text-white">Dashboard</h2>

<?php if (!isset($stats['status']) || $stats['status'] !== 'success'): ?>
    <div class="alert alert-danger">Error loading dashboard data: <?php echo htmlspecialchars($stats['message'] ?? 'API Connection Failed'); ?></div>
<?php else: ?>
    <div class="row mb-4">
        <div class="col-md-4">
            <div class="stat-card">
                <div class="card-body">
                    <h5 class="text-white">Total Students</h5>
                    <p class="stat-number mb-0"><?php echo htmlspecialchars($totalStudents); ?></p>
                </div>
            </div>
        </div>
    </div>

    <div class="row">
        <div class="col-md-8">
            <div class="dashboard-chart-container">
                <h5 class="text-white mb-3">Students by Department</h5>
                <canvas id="deptChart" width="400" height="200"></canvas>
            </div>
        </div>
    </div>

    <script>
        document.addEventListener("DOMContentLoaded", function() {
            const ctx = document.getElementById('deptChart').getContext('2d');
            const chart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: <?php echo json_encode($departmentLabels); ?>,
                    datasets: [{
                        label: 'Number of Students',
                        data: <?php echo json_encode($departmentData); ?>,
                        backgroundColor: 'rgba(255, 183, 3, 0.7)',
                        borderColor: 'rgba(255, 215, 0, 1)',
                        borderWidth: 1,
                        borderRadius: 4,
                        hoverBackgroundColor: 'rgba(255, 215, 0, 0.9)'
                    }]
                },
                options: {
                    responsive: true,
                    color: '#cbd5e1',
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: { stepSize: 1, color: '#cbd5e1' },
                            grid: { color: 'rgba(255, 255, 255, 0.1)' }
                        },
                        x: {
                            ticks: { color: '#cbd5e1' },
                            grid: { color: 'rgba(255, 255, 255, 0.1)' }
                        }
                    },
                    plugins: {
                        legend: { labels: { color: '#cbd5e1' } }
                    }
                }
            });
        });
    </script>
<?php endif; ?>

<?php include_once 'includes/footer.php'; ?>
