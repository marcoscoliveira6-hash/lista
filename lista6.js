function operar(sinal) {
    const n1 = parseFloat(document.getElementById('num1').value);
    const n2 = parseFloat(document.getElementById('num2').value);
    const display = document.getElementById('display-res');

    if (isNaN(n1) || isNaN(n2)) {
        display.innerText = "Digite os dois números!";
        display.style.color = "red";
        return;
    }

    let resultado;

    switch (sinal) {
        case '+': resultado = n1 + n2; break;
        case '-': resultado = n1 - n2; break;
        case '*': resultado = n1 * n2; break;
        case '/':
            if (n2 === 0) {
                display.innerText = "Divisão por zero!";
                display.style.color = "red";
                return;
            }
            resultado = n1 / n2;
            break;
    }

    display.style.color = "#007bff";
    display.innerText = `Resultado: ${resultado}`;
}