let segundos = 0;
let cronometro;

function formatarTempo(s) {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;

    const format = (n) => n < 10 ? `0${n}` : n;

    return `${format(h)}:${format(m)}:${format(sec)}`;
}

function iniciar() {
    document.getElementById('startBtn').disabled = true;
    cronometro = setInterval(() => {
        segundos++;
        document.getElementById('display').innerText = formatarTempo(segundos);
    }, 1000);
}

function pausar() {
    document.getElementById('startBtn').disabled = false;
    clearInterval(cronometro);
}

function reiniciar() {
    pausar();
    segundos = 0;
    document.getElementById('display').innerText = "00:00:00";
}