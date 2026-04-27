function cadastrarUsuario() {
    const nome = document.getElementById('nome').value;
    const idade = document.getElementById('idade').value;
    const email = document.getElementById('email').value;
    const lista = document.getElementById('lista');

    if (nome === "" || idade === "" || email === "") {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    const divUsuario = document.createElement('div');
    divUsuario.className = 'usuario-item';

    divUsuario.innerHTML = `
            <p><strong>Nome:</strong> ${nome}</p>
            <p><strong>Idade:</strong> ${idade} anos</p>
            <p><strong>E-mail:</strong> ${email}</p>
        `;

    lista.prepend(divUsuario);

    document.getElementById('nome').value = "";
    document.getElementById('idade').value = "";
    document.getElementById('email').value = "";
}