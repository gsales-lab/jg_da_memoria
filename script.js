const tabuleiro = document.getElementById('tabuleiro');
const tentativasEl = document.getElementById('tentativas');
const paresEl = document.getElementById('pares');
const tempoEl = document.getElementById('tempo');
const mensagemEl = document.getElementById('mensagem');
const btnIniciar = document.getElementById('btn-iniciar');

const emojis = ['🍕', '🍔', '🍟', '🌭', '🍩', '🍦', '🍉', '🍓'];

let primeiraCarta = null;
let segundaCarta = null;
let bloqueado = true;
let tentativas = 0;
let pares = 0;
let tempo = 120;
let cronometro = null;

function criarTabuleiro() {
    tabuleiro.innerHTML = '';
    const baralho = [...emojis, ...emojis].sort(() => Math.random() - 0.5);

    baralho.forEach((emoji) => {
        const carta = document.createElement('div');
        carta.classList.add('carta');
        carta.dataset.emoji = emoji;
        carta.textContent = '?';
        carta.addEventListener('click', virarCarta);
        tabuleiro.appendChild(carta);
    });
}

function virarCarta() {
    if (bloqueado || this === primeiraCarta || this.classList.contains('encontrada')) {
        return;
    }

    this.classList.add('virada');
    this.textContent = this.dataset.emoji;

    if (!primeiraCarta) {
        primeiraCarta = this;
        return;
    }

    segundaCarta = this;
    tentativas++;
    tentativasEl.textContent = tentativas;
    verificarPar();
}

function verificarPar() {
    const acertou = primeiraCarta.dataset.emoji === segundaCarta.dataset.emoji;

    if (acertou) {
        primeiraCarta.classList.add('encontrada');
        segundaCarta.classList.add('encontrada');
        pares++;
        paresEl.textContent = pares;
        limparEscolha();

        if (pares === 8) {
            finalizarJogo('Parabéns! Você encontrou todos os pares!');
        }
    } else {
        bloqueado = true;
        setTimeout(() => {
            primeiraCarta.classList.remove('virada');
            segundaCarta.classList.remove('virada');
            primeiraCarta.textContent = '?';
            segundaCarta.textContent = '?';
            limparEscolha();
        }, 800);
    }
}

function limparEscolha() {
    primeiraCarta = null;
    segundaCarta = null;
    bloqueado = false;
}

function finalizarJogo(texto) {
    clearInterval(cronometro);
    bloqueado = true;
    mensagemEl.textContent = texto;
}

function iniciarJogo() {
    clearInterval(cronometro);
    primeiraCarta = null;
    segundaCarta = null;
    tentativas = 0;
    pares = 0;
    tempo = 120;
    bloqueado = false;

    tentativasEl.textContent = tentativas;
    paresEl.textContent = pares;
    tempoEl.textContent = tempo;
    mensagemEl.textContent = '';
    btnIniciar.textContent = 'Reiniciar';

    criarTabuleiro();

    cronometro = setInterval(() => {
        tempo--;
        tempoEl.textContent = tempo;

        if (tempo === 0) {
            finalizarJogo('Tempo esgotado! Tente novamente.');
        }
    }, 1000);
}

btnIniciar.addEventListener('click', iniciarJogo);
criarTabuleiro();