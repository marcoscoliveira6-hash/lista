function analisar() {
    const texto = document.getElementById('textoArea').value;

    const numCaracteres = texto.length;

    const palavras = texto.trim().split(/\s+/);
    const numPalavras = texto.trim() === "" ? 0 : palavras.length;

    const maiusculas = texto.match(/[A-ZÀ-Ú]/g) || [];
    const numMaiusculas = maiusculas.length;

    document.getElementById('countChar').innerText = numCaracteres;
    document.getElementById('countWords').innerText = numPalavras;
    document.getElementById('countUpper').innerText = numMaiusculas;
}