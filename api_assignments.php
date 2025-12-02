<?php
require 'db.php';
$method = $_SERVER['REQUEST_METHOD'];
if($method === 'GET'){
  $stmt = $pdo->query('SELECT a.*, c.class_name FROM assignments a JOIN classes c ON a.class_id = c.id ORDER BY a.due_date DESC');
  echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
  exit;
}
$input = json_decode(file_get_contents('php://input'), true);
if($method === 'POST'){
  $stmt = $pdo->prepare('INSERT INTO assignments (class_id, title, max_score, due_date) VALUES (?,?,?,?)');
  $stmt->execute([$input['class_id'],$input['title'],$input['max_score'],$input['due_date']]);
  echo json_encode(['ok'=>true,'id'=>$pdo->lastInsertId()]);
  exit;
}
http_response_code(405);
echo json_encode(['error'=>'Method not allowed']);
