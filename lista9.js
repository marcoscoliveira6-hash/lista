function validarSenha() {
    const senha = document.getElementById('senha').value;
    const feedback = document.getElementById('feedback');

    if (senha.length === 0) {
        feedback.style.display = 'none';
        return;
    }

    feedback.style.display = 'block';

    if (senha.length < 8) {
        feedback.innerText = "Senha Fraca (mínimo 8 caracteres)";
        feedback.className = "fraca";
    } else {
        feedback.innerText = "Senha Forte!";
        feedback.className = "forte";
    }
}