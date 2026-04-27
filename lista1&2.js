function gerarTabuada() {
    const num = Number(document.getElementById('ex1_num').value);
    const op = document.getElementById('ex2_op').value;
    const res = document.getElementById('res_tabuada');
    let output = "";

    for (let i = 0; i <= 10; i++) {
        let conta;
        if (op === "soma") conta = `${num} + ${i} = ${num + i}`;
        else if (op === "sub") conta = `${num} - ${i} = ${num - i}`;
        else if (op === "mult") conta = `${num} x ${i} = ${num * i}`;
        else if (op === "div") conta = i !== 0 ? `${num} / ${i} = ${(num / i).toFixed(2)}` : "Divisão por 0";

        output += conta + "<br>";
    }
    res.innerHTML = output;
}