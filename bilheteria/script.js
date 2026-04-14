let idade = Number(prompt("Qual a sua idade?"));
let estudante = prompt("Você é estudante? (Sim/Não)");
if (idade < 12 || idade > 60 || estudante == "Sim") {
    alert("Você tem direito a meia-entrada! Valor total: R$20,00")
} else {
    alert("Valor do ingresso R$:40,00")
}