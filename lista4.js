function verificarIdade() {
    const idade = document.getElementById('idadeInput').value;
    const display = document.getElementById('resultado');

    if (idade === "") {
        display.innerHTML = "Por favor, digite uma idade.";
        display.style.color = "red";
        return;
    }

    const valorIdade = parseInt(idade);
    let categoria = "";

    if (valorIdade < 0) {
        categoria = "Idade inválida";
        display.style.color = "red";
    } else if (valorIdade <= 12) {
        categoria = "Criança";
        display.style.color = "#f39c12";
    } else if (valorIdade <= 17) {
        categoria = "Adolescente";
        display.style.color = "#9b59b6";
    } else if (valorIdade <= 59) {
        categoria = "Adulto";
        display.style.color = "#2980b9";
    } else {
        categoria = "Idoso";
        display.style.color = "#27ae60";
    }

    display.innerHTML = "Você é: " + categoria;
}