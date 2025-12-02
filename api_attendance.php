<?php
require 'db.php';
$method = $_SERVER['REQUEST_METHOD'];
if($method === 'GET'){
  $class_id = intval($_GET['class_id'] ?? 0);
  $date = $_GET['date'] ?? null;
  if(!$class_id || !$date){ echo json_encode([]); exit; }
  $stmt = $pdo->prepare('SELECT * FROM attendance WHERE class_id=? AND date=?');
  $stmt->execute([$class_id, $date]);
  echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
  exit;
}
// POST to insert/update bulk attendance
$input = json_decode(file_get_contents('php://input'), true);
if($method === 'POST'){
  $class_id = intval($input['class_id']);
  $date = $input['date'];
  $rows = $input['rows'] ?? [];
  // For simplicity: delete existing for that class+date then insert incoming rows
  $del = $pdo->prepare('DELETE FROM attendance WHERE class_id=? AND date=?');
  $del->execute([$class_id, $date]);
  $ins = $pdo->prepare('INSERT INTO attendance (student_id, class_id, date, status) VALUES (?,?,?,?)');
  foreach($rows as $r){
    $ins->execute([$r['student_id'], $class_id, $date, $r['status']]);
  }
  echo json_encode(['ok'=>true]);
  exit;
}
http_response_code(405);
echo json_encode(['error'=>'Method not allowed']);
