let salario = Number(prompt("Qual é seu salário? "));
let parcela = Number(prompt("Qual o valor da parcela desejada?"));
// Calcula o limite de 30%
let limite = salario * 0.30;
if (parcela > limite) {
    alert("Empréstimo Negado: Parcela muito alta.");
    alert("Seu limite é de R$ " + limite.toFixed(2)); // Dica: é bom mostrar pro cliente o porquê!
} else {
    (parcela < limite)
        alert("Empréstimo Aceito.");
}