function calcularDesconto() {
    const valor = parseFloat(document.getElementById('valorCompra').value);
    const display = document.getElementById('resultado');

    if (isNaN(valor) || valor <= 0) {
        alert("Insira um valor de compra válido!");
        return;
    }

    let porcentagem = 0;

    if (valor <= 100) {
        porcentagem = 0;
    } else if (valor <= 500) {
        porcentagem = 0.10;
    } else {
        porcentagem = 0.20;
    }

    const valorDesconto = valor * porcentagem;
    const valorFinal = valor - valorDesconto;

    const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    display.style.display = 'block';
    display.innerHTML = `
            <div class="info-valor">Subtotal: ${brl(valor)}</div>
            <div class="info-desconto">Desconto (${porcentagem * 100}%): - ${brl(valorDesconto)}</div>
            <div class="total-final">Total: ${brl(valorFinal)}</div>
        `;
}