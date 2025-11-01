function verificarNumero() {
    let x = document.getElementById("numero").value;
    let saida = document.getElementById("saida");

    if (x === "") {
        saida.innerHTML = "Por favor, digite um número!";
        return;
    }

    if (x > 0) {
        saida.innerHTML = "positivo";
    } else if (x < 0) {
        saida.innerHTML = "negativo";
    } else {
        saida.innerHTML = "nulo";
    }
}