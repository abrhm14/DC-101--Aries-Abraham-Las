<?php
require 'db.php';
// Return students, classes, assignments, and basic joined info.
if(isset($_GET['report_class_id'])) {
  $class_id = intval($_GET['report_class_id']);
  // attendance summary per student for the class
  $stmt = $pdo->prepare("SELECT s.id, s.student_number, s.first_name, s.last_name,
    SUM(a.status='Present') AS present_count,
    COUNT(a.id) AS total_days
    FROM students s
    LEFT JOIN attendance a ON s.id = a.student_id AND a.class_id = ?
    GROUP BY s.id");
  $stmt->execute([$class_id]);
  $attendance = $stmt->fetchAll(PDO::FETCH_ASSOC);

  // grades average per student for assignments in class
  $stmt = $pdo->prepare("SELECT s.id, s.student_number, s.first_name, s.last_name,
    AVG(g.score) AS avg_score
    FROM students s
    LEFT JOIN grades g ON s.id = g.student_id
    LEFT JOIN assignments asn ON g.assignment_id = asn.id AND asn.class_id = ?
    GROUP BY s.id");
  $stmt->execute([$class_id]);
  $grades = $stmt->fetchAll(PDO::FETCH_ASSOC);

  echo json_encode(['attendance_summary'=>$attendance,'grades_summary'=>$grades]);
  exit;
}

$students = $pdo->query('SELECT * FROM students ORDER BY last_name, first_name')->fetchAll(PDO::FETCH_ASSOC);
$classes = $pdo->query('SELECT * FROM classes ORDER BY class_name')->fetchAll(PDO::FETCH_ASSOC);
// assignments with class name
$stmt = $pdo->query('SELECT a.*, c.class_name FROM assignments a JOIN classes c ON a.class_id = c.id ORDER BY a.due_date DESC');
$assignments = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode(['students'=>$students,'classes'=>$classes,'assignments'=>$assignments]);
