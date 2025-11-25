<?php
$servidor = "localhost";
$usuario = "root";
$senha = "";
$banco = "paroquia";

$con = new mysqli($servidor, $usuario, $senha, $banco);

if($con->connect_error){
    die("Falha na conexão: " . $con->connect_error);
}
?>
