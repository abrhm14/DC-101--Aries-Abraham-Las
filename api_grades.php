<?php
require 'db.php';
$method = $_SERVER['REQUEST_METHOD'];
$input = json_decode(file_get_contents('php://input'), true);
if($method === 'POST'){
  $assignment_id = intval($input['assignment_id']);
  $rows = $input['rows'] ?? [];
  // Insert or update grades: simple approach - delete existing for assignment and insert
  $del = $pdo->prepare('DELETE FROM grades WHERE assignment_id = ?');
  $del->execute([$assignment_id]);
  $ins = $pdo->prepare('INSERT INTO grades (student_id, assignment_id, score) VALUES (?,?,?)');
  foreach($rows as $r){
    $ins->execute([$r['student_id'], $assignment_id, $r['score']]);
  }
  echo json_encode(['ok'=>true]);
  exit;
}
http_response_code(405);
echo json_encode(['error'=>'Method not allowed']);
