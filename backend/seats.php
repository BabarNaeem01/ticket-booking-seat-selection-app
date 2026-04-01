<?php
require "db.php";
$result = $connection->query("SELECT id, label, status FROM seats ORDER BY id ASC");
$seats = [];
while ($row = $result->fetch_assoc()) {
    $seats[] = $row;
}
echo json_encode($seats);
?>
