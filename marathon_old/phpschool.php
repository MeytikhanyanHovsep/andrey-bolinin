<?php

//require_once __DIR__.'/vendor/autoload.php';

$connectCRM = new PDO('pgsql:host=127.0.0.1;dbname=hmcrm', 'root', 'RV9LzYxGaLctRMnR');
$statement = $connectCRM->prepare('INSERT INTO lead (user_id,first_name,mobile_phone,email,event,created_at,updated_at)
                                  VALUES (:user_id,:first_name,:mobile_phone,:email,:event,:created_at,:updated_at)');
$statement->bindValue(':user_id', 1);
$statement->bindValue(':first_name', $_POST['name']);
$statement->bindValue(':mobile_phone', $_POST['phone']);
$statement->bindValue(':email', $_POST['email']);
if (isset($_GET['utm_source'])) {
    $statement->bindValue(':event', 'phpschool_marathon_'.$_GET['utm_source']);
} else {
    $statement->bindValue(':event', 'phpschool_marathon');
}

$statement->bindValue(':created_at', date('Y-m-d H:i:s'), time());
$statement->bindValue(':updated_at', date('Y-m-d H:i:s'), time());
$result = $statement->execute();
//file_put_contents(__DIR__.'/test.log', json_encode($statement->errorInfo()), FILE_APPEND);

header('Location: https://t.me/phpschoolbot');
