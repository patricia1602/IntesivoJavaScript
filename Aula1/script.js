// camelPause
const nomeCapitulo = document.getElementById("capitulo");
const audio = document.getElementById("audio-capitulo");
const botaoPlayPause = document.getElementById("play-pause");
const botaoProximoCapitulo = document.getElementById("proximo");
const botaoCapituloAnterior = document.getElementById("anterior");

const quantidadeCapitulos = 10;
let taTocando = false;
let capitulo = 1;
// console.log(audio);

const autoPlayOnChange = true;

function tocarFaixa() {
  audio.play().catch((err) => {
    console.warn("Não foi possível iniciar a reprodução automaticamente:", err);
  });
  taTocando = true;
  botaoPlayPause.classList.add("tocando");
}

function pausarFaixa() {
  audio.pause();
  taTocando = false;
  botaoPlayPause.classList.remove("tocando");
}

function tocarOuPausarFaixa() {
  if (taTocando === true) {
    pausarFaixa();
  } else {
    tocarFaixa();
  }
}

function atualizarFonteETexto(doAutoPlay =  autoPlayOnChange) {
    audio.src = `./audios/${capitulo}.mp3`;
    nomeCapitulo.innerText =  "Capítulo " + capitulo;
        
    if(doAutoPlay) {
        tocarFaixa();
    }else {
        pausarFaixa();
    }
}

function capituloAnterior() {
  pausarFaixa();

  if (capitulo === 1) {
    capitulo = quantidadeCapitulos;
  } else {
    capitulo -= 1;
  }

  atualizarFonteETexto();
  
}

function proximoCapitulo() {
  pausarFaixa();

  if (capitulo < quantidadeCapitulos) {
    capitulo += 1;
  } else {
    capitulo = 1;
  }

  atualizarFonteETexto();
}

// audio.play();
audio.addEventListener("play", () => {
    taTocando = true;
    botaoPlayPause.classList.add("tocando");
});

audio.addEventListener("pause", () => {
  taTocando = false;
  botaoPlayPause.classList.remove("tocando");
});
audio.addEventListener("ended", proximoCapitulo);

audio.addEventListener("error", (e) => {
  console.error("Erro ao carregar o áudio do capítulo", capitulo, e);
});

botaoPlayPause.addEventListener("click", tocarOuPausarFaixa);
botaoCapituloAnterior.addEventListener("click", capituloAnterior);
botaoProximoCapitulo.addEventListener("click", proximoCapitulo);

nomeCapitulo.innerText = "Capítulo " + capitulo;

