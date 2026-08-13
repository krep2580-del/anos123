<?php
/**
 * ฟังก์ชัน Helper สำหรับเรียก API ภายใน (Internal API Call)
 * @param string $endpoint เช่น 'get_students.php'
 * @param string $method 'GET' หรือ 'POST'
 * @param array $data ข้อมูลที่ต้องการส่ง (เฉพาะ POST)
 * @return array/null ข้อมูลที่ถูก decode เป็น array
 */
function callApi($endpoint, $method = 'GET', $data = []) {
    // 'api' คือชื่อ service ของ API container ใน docker-compose
    $url = "http://api/" . ltrim($endpoint, '/');
    
    $options = [
        'http' => [
            'method'  => $method,
            'header'  => "Content-Type: application/json\r\n",
            'ignore_errors' => true // เพื่อให้ get ค่า response 500 กลับมาดูได้
        ]
    ];
    
    if ($method === 'POST') {
        $options['http']['content'] = json_encode($data);
    }
    
    $context  = stream_context_create($options);
    $result = @file_get_contents($url, false, $context);
    
    if ($result === false) {
        return ['status' => 'error', 'message' => 'Cannot connect to API service.'];
    }
    
    return json_decode($result, true);
}
?>
