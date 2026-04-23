function verificar() {
    let numero = parseFloat(document.getElementById("numero").value);
    let resultado = document.getElementById("resultado");

    if (isNaN(numero)) {
        resultado.innerText = "Por favor, digite um número válido!";
        return;
    }

    if (numero > 0) {
        resultado.innerText = numero + "é positivo";
        resultado.style.color = "blue";
    } else if (numero < 0) {
        resultado.innerText = numero + "é negativo";
        resultado.style.color = "red";
    } else {
        resultado.innerText = "O número é zero";
        resultado.style.color = "green";
    }
}
function limpar() {
   document.getElementById("numero").value = ""; 
   document.getElementById("resultado").innerText = "";
}