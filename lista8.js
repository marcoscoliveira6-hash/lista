function converter() {
    const reais = parseFloat(document.getElementById('reais').value);
    const cotacao = parseFloat(document.getElementById('cotacao').value);
    const display = document.getElementById('resultado');

    if (isNaN(reais) || isNaN(cotacao) || cotacao <= 0) {
        display.innerText = "Informe valores válidos!";
        display.style.color = "#d63031";
        return;
    }

    const dolares = reais / cotacao;

    display.style.color = "#00b894";
    display.innerHTML = `U$ ${dolares.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}