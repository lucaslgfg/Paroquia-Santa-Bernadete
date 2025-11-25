<?php
include "conexao.php";

$nome = $_POST["nome"] ?? null;
$pedido = $_POST["pedido"];

$sql = "INSERT INTO pedidos_oracao (nome, pedido) VALUES (?, ?)";
$stmt = $con->prepare($sql);
$stmt->bind_param("ss", $nome, $pedido);

if($stmt->execute()){
    echo "Pedido de oração enviado com sucesso!";
} else {
    echo "Erro ao enviar pedido.";
}
?>
