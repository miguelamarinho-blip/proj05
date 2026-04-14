let valorDaCompra = Number(prompt("Qual o valor da compra?"));
let regiao = prompt("Qual é sua região? Sul, Sudeste ou Outras?") 
if (valorDaCompra > 250) {
    alert("Você tem frete grátis!")
} else {
    // Se o código chegou aqui, é porque o valor é menor ou igual a 250.
    // Agora precisamos decidir o valor do frete baseado na regiao:
    if (regiao == "Sul") {
        let total = valorDaCompra + 20;
        alert("Valor total é: R$ " + total.toFixed(2));
    }
    if (regiao == "Sudeste") {
        let total = valorDaCompra + 10;
        alert("Valor total é: R$ " + total.toFixed(2));
    }
    else{
        let total = valorDaCompra + 30;
        alert("Valor total é: R$ " + total.toFixed(2));
    }
}