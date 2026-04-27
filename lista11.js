function iniciarContagem() {
    const numero = parseInt(document.getElementById('numeroInicio').value);
    const display = document.getElementById('contagem');

    if (isNaN(numero) || numero < 0) {
        display.innerText = "Digite um número positivo!";
        return;
    }

    let resultado = "";

    for (let i = numero; i >= 0; i--) {
        resultado += i + (i === 0 ? "" : " ... ");
    }

    display.innerText = resultado;
}