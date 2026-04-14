let valorDoPedido = Number(prompt("Digite o valor do pedido, por favor."));
if (valorDoPedido > 0) {
    if (valorDoPedido > 50) {
    let temCartao = prompt("Você tem cartão fidelidade? (Sim/Não)");
    if (temCartao == "Sim") {
        // calcula o desconto de 10%
        let valorFinal = valorDoDesconto * 0.9
        alert("Desconto aplicado! Total: R$ " + valorFinal.toFixed((2)));
    } else {
        // Não tem cartão, ganha o brinde
        alert("Valor: R$ " + valorDoPedido.toFixed(2) + "\nVocê ganhou um Cookie de brinde! 🍪")
    } 

} else {
    // AQUI é o caso de quem gastou 50 ou menos
    alert("Total a pagar: R$ " + valorDoPedido.toFixed(2));
}
} else {
    alert("Valor inválido");
}