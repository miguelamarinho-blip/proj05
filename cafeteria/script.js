let valorDoCarro = Number(prompt("Diga o valor do carro"));
let formaDePagamento = prompt("Qual será a forma de pagamento? (PIX, Cartão ou Financiamento)");

if (formaDePagamento == "PIX") {
    let desconto = valorDoCarro * 0.15;
    let valorFinal = valorDoCarro - desconto;
    alert("O valor no PIX é: R$ " + valorFinal.toFixed(2));
} 
else if (formaDePagamento == "Cartão") {
    let juros = valorDoCarro * 0.05; 
    let valorTotal = valorDoCarro + juros; 
    let parcela = valorTotal / 24;
    
    // O alert tem que ficar AQUI dentro, antes de fechar a chave do Cartão
    alert("O valor total no Cartão é R$ " + valorTotal.toFixed(2));
    alert("O valor de cada parcela (24x) é R$ " + parcela.toFixed(2));
} 
else if (formaDePagamento == "Financiamento") {
    let juros = valorDoCarro * 0.20;
    let valorTotal = valorDoCarro + juros;
    let parcela = valorTotal / 48;
    
    alert("Total Financiado: R$ " + valorTotal.toFixed(2) + "\nParcelas (48x): R$ " + parcela.toFixed(2));
} 
else {
    alert("Opção inválida! Tente novamente.");
}