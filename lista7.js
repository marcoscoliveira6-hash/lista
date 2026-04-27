function verificarParidade() {
    const input = document.getElementById('numeroInput');
    const display = document.getElementById('resultado');
    const num = parseInt(input.value);

    if (isNaN(num)) {
        display.innerText = "Digite um número!";
        display.style.color = "#d63031";
        return;
    }

    if (num % 2 === 0) {
        display.innerText = `O número ${num} é PAR`;
        display.style.color = "#00b894"; // Verde
    } else {
        display.innerText = `O número ${num} é ÍMPAR`;
        display.style.color = "#0984e3"; // Azul
    }
}