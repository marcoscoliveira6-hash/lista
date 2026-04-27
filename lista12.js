let numeroSecreto;
let tentativas = 0;

function iniciarJogo() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativas = 0;
    document.getElementById('feedback').innerText = "";
    document.getElementById('palpite').value = "";
    document.getElementById('btnNovoJogo').style.display = 'none';
    console.log("Dica para o dev: " + numeroSecreto);
}

function verificarPalpite() {
    const palpite = parseInt(document.getElementById('palpite').value);
    const feedback = document.getElementById('feedback');

    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        feedback.innerText = "Por favor, digite um número entre 1 e 100!";
        return;
    }

    tentativas++;

    if (palpite === numeroSecreto) {
        feedback.innerHTML = `<span style="color: #2ecc71">ACERTOU! 🎉</span><br>O número era ${numeroSecreto}.<br>Tentativas: ${tentativas}`;
        document.getElementById('btnNovoJogo').style.display = 'inline-block';
    } else if (palpite < numeroSecreto) {
        feedback.innerText = "O número secreto é MAIOR! ⬆️";
    } else {
        feedback.innerText = "O número secreto é MENOR! ⬇️";
    }
}

iniciarJogo();