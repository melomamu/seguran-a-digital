const botoes = document.querySelectorAll(".botao");
const abas = document.querySelectorAll(".aba-conteudo");
const contadores = document.querySelectorAll(".contador");

const tempoObjetivo1 = new Date("2026-11-23T00:00:00"); // FUVEST
const tempoObjetivo2 = new Date("2026-10-26T00:00:00"); // UNICAMP
const tempoObjetivo3 = new Date("2026-11-02T00:00:00"); // UNESP
const tempoObjetivo4 = new Date("2026-11-22T00:00:00"); // UnB

const tempos = [tempoObjetivo1, tempoObjetivo2, tempoObjetivo3, tempoObjetivo4];

function calculaTempo(tempoObjetivo) {
    let agora = new Date();
    let diferenca = tempoObjetivo - agora;

    if (diferenca <= 0) return [0, 0, 0, 0];

    let segundos = Math.floor(diferenca / 1000);
    let minutos = Math.floor(segundos / 60);
    let horas = Math.floor(minutos / 60);
    let dias = Math.floor(horas / 24);

    segundos %= 60;
    minutos %= 60;
    horas %= 24;

    return [dias, horas, minutos, segundos];
}

function atualizaCronometro() {
    for (let i = 0; i < contadores.length; i++) {
        let tempo = calculaTempo(tempos[i]);

        document.getElementById("dias" + i).textContent = tempo[0];
        document.getElementById("horas" + i).textContent = tempo[1];
        document.getElementById("min" + i).textContent = tempo[2];
        document.getElementById("seg" + i).textContent = tempo[3];
    }
}

function comecaCronometro() {
    atualizaCronometro();
    setInterval(atualizaCronometro, 1000);
}

comecaCronometro();

// troca de abas
for (let i = 0; i < botoes.length; i++) {
    botoes[i].onclick = function () {
        for (let j = 0; j < botoes.length; j++) {
            botoes[j].classList.remove("ativo");
            abas[j].classList.remove("ativo");
        }

        botoes[i].classList.add("ativo");
        abas[i].classList.add("ativo");
    };
}