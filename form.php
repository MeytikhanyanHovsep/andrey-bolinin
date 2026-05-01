<?php

//require_once __DIR__.'/vendor/autoload.php';

try {
    $connectCRM = new PDO('pgsql:host=127.0.0.1;dbname=crm', 'postgres', 'root');
    $statement = $connectCRM->prepare('INSERT INTO lead (name,email,phone,telegram,event,created_at,updated_at)
                                      VALUES (:name,:email,:phone,:telegram,:event,:created_at,:updated_at)');
    $statement->bindValue(':name', $_POST['fio']);
    $statement->bindValue(':email', $_POST['email']);
    $statement->bindValue(':phone', $_POST['phone']);
    $statement->bindValue(':telegram', $_POST['telegram']);
    $statement->bindValue(':event', 'bootcamp');
    $statement->bindValue(':created_at', date('Y-m-d H:i:s'), time());
    $statement->bindValue(':updated_at', date('Y-m-d H:i:s'), time());
    $result = $statement->execute();
} catch (PDOException $e) {
    echo $e->getMessage();
    file_put_contents(__DIR__.'/test.log', $e->getMessage(), FILE_APPEND);
    exit;
}

header('Location: https://andreybolonin.com/thx/');
