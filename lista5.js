function calcularMedia() {
    const nota1 = parseFloat(document.getElementById('n1').value);
    const nota2 = parseFloat(document.getElementById('n2').value);
    const nota3 = parseFloat(document.getElementById('n3').value);
    const resDiv = document.getElementById('resultado');

    if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
        resDiv.innerHTML = "Preencha todas as notas!";
        resDiv.className = "reprovado";
        return;
    }

    const media = (nota1 + nota2 + nota3) / 3;

    let mensagem = "";
    let classeCss = "";

    if (media >= 7) {
        mensagem = `Média: ${media.toFixed(1)} <br> <strong>APROVADO</strong>`;
        classeCss = "aprovado";
    } else {
        mensagem = `Média: ${media.toFixed(1)} <br> <strong>REPROVADO</strong>`;
        classeCss = "reprovado";
    }

    resDiv.innerHTML = mensagem;
    resDiv.className = classeCss;
}