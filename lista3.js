function calcularIMC() {
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const divResultado = document.getElementById('resultado');

    if (isNaN(peso) || isNaN(altura) || altura <= 0) {
        divResultado.innerHTML = "Por favor, insira valores válidos.";
        divResultado.style.color = "red";
        return;
    }

    const imc = peso / (altura * altura);
    let rotulo = "";

    if (imc < 18.5) {
        rotulo = "Abaixo do peso";
    } else if (imc <= 24.9) {
        rotulo = "Peso normal";
    } else if (imc <= 29.9) {
        rotulo = "Sobrepeso";
    } else {
        rotulo = "Obesidade";
    }

    divResultado.style.color = "#333";
    divResultado.innerHTML = `
            <p>Seu IMC é: <span class="destaque">${imc.toFixed(2)}</span></p>
            <p><strong>${rotulo}</strong></p>
        `;
}