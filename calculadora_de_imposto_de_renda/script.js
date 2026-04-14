let salarioBruto = Number(prompt("Digite o seu salário bruto mensal:"));
let imposto = 0;

if (salarioBruto <= 2112.00) {
    imposto = 0; // Isento
} else if (salarioBruto <= 2826.65) {
    imposto = salarioBruto * 0.075; // 7,5%
} else if (salarioBruto <= 3751.05) {
    imposto = salarioBruto * 0.15; // 15%
} else {
    imposto = salarioBruto * 0.225; // 22,5%
}

let salarioLiquido = salarioBruto - imposto;

alert("Valor do Imposto: R$ " + imposto.toFixed(2));
alert("Salário Líquido: R$ " + salarioLiquido.toFixed(2));