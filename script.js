const texto =
`Meu amor Milena,

Talvez eu não consiga colocar em palavras tudo o que sinto por você.

Mas quero que saiba que cada momento ao seu lado se tornou especial.

Seu sorriso, sua voz, seu jeito...

Tudo isso transformou aqueles dias q são normais em momentos únicos.

Muito Obrigado por existir.

Para a minha futura esposa Eu te amo muito❤️`;

let cartaAberta = false;

function abrirCarta(){

if(cartaAberta) return;

cartaAberta = true;

document
.getElementById("carta")
.classList.remove("hidden");

document
.getElementById("carta")
.scrollIntoView({
behavior:"smooth"
});

let i = 0;

const destino =
document.getElementById("textoCarta");

destino.innerHTML = "";

const efeito = setInterval(()=>{

if(i < texto.length){

destino.innerHTML += texto.charAt(i);
i++;

}else{

clearInterval(efeito);

}

},40);

}

function atualizarContador(){

const inicio =
new Date("2025-03-06T00:00:00");

const agora = new Date();

const diff = agora - inicio;

const dias =
Math.floor(diff/(1000*60*60*24));

const horas =
Math.floor(diff/(1000*60*60))%24;

const minutos =
Math.floor(diff/(1000*60))%60;

const segundos =
Math.floor(diff/1000)%60;

document.getElementById("contador")
.innerHTML =
`${dias} dias
${horas} horas
${minutos} minutos
${segundos} segundos`;

}

setInterval(atualizarContador,1000);

function mensagem(tipo){

if(tipo===1){

alert(
"Mesmo nos dias difíceis, você continua sendo uma das melhores partes da minha vida ❤️"
);

}

if(tipo===2){

alert(
"Se estiver com saudade, lembra que meu coração sempre encontra um jeito de chegar até você ❤️"
);

}

if(tipo===3){

alert(
"Seu sorriso é um das sete maravilhas do mundo e só tenho pra mim ❤️"
);

}

}

function criarCoracao(){

const heart =
document.createElement("div");

heart.classList.add("heart");

heart.innerHTML = "❤️";

heart.style.left =
Math.random()*100+"vw";

heart.style.fontSize =
Math.random()*20+15+"px";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},5000);

}

setInterval(criarCoracao,300);

atualizarContador();

function tocarMusica(){

    const musica =
    document.getElementById("musica");

    const botao =
    document.getElementById("btnMusica");

    if(musica.paused){

        musica.play();

        botao.innerHTML =
        "⏸️ Pausar música";

    }else{

        musica.pause();

        botao.innerHTML =
        "🎵 Tocar nossa música";

    }

}