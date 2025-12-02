<?php
require 'db.php';
$method = $_SERVER['REQUEST_METHOD'];
if($method === 'GET'){
  $stmt = $pdo->query('SELECT * FROM students ORDER BY last_name, first_name');
  echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
  exit;
}
$input = json_decode(file_get_contents('php://input'), true);
if($method === 'POST'){
  $stmt = $pdo->prepare('INSERT INTO students (student_number, first_name, last_name, email) VALUES (?,?,?,?)');
  $stmt->execute([$input['student_number'],$input['first_name'],$input['last_name'],$input['email']]);
  echo json_encode(['ok'=>true,'id'=>$pdo->lastInsertId()]);
  exit;
}
if($method === 'PUT'){
  $stmt = $pdo->prepare('UPDATE students SET student_number=?, first_name=?, last_name=?, email=? WHERE id=?');
  $stmt->execute([$input['student_number'],$input['first_name'],$input['last_name'],$input['email'],$input['id']]);
  echo json_encode(['ok'=>true]);
  exit;
}
if($method === 'DELETE'){
  $stmt = $pdo->prepare('DELETE FROM students WHERE id=?');
  $stmt->execute([$input['id']]);
  echo json_encode(['ok'=>true]);
  exit;
}
http_response_code(405);
echo json_encode(['error'=>'Method not allowed']);
