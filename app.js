// let titulo = document.querySelector("h1");
// titulo.innerHTML = "Jogo do número secreto"

// let paragrafo = document.querySelector("p");
// paragrafo.innerHTML = "Escolha um número entre 1 e 10";

// function verificarChute() {
//     console.log("o botão foi clicado")
// }
let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();  /*Armazenando uma função dentro de uma variável*/
let tentativas = 1;


function exibirTextoNaTela(tag, texto) {  /* crio a função e digo o que essa função vai usar: tags e textos*/
    let campo = document.querySelector(tag);  /* Agora eu referencio e guardo em uma variável a tag do html */
    campo.innerHTML = texto; /* digo que o que estará dentro dessa variável no html é o texto  */
    responsiveVoice.speak(texto, "Brazilian Portuguese Female", {rate:1.2});
}   

/* abaixo eu invoco a função, quantas vezes eu quiser, passando os parâmetros que aparecerão lá no site, nesse caso a tag h1,p e o texto dentro delas */

function exibirMensagemInicial() {  /* deixei o texto em forma de função para chamar ela em momentos específicos do game */

exibirTextoNaTela("h1", "Jogo do número secreto");
exibirTextoNaTela("p", "Escolha um número entre 1 a 10");

}
exibirMensagemInicial(); /* volta a tocar a função */


function verificarChute() {
    let chute = document.querySelector("input").value;  /* Verifica o número que o usuário digitar no input do HTML */
    
    if (chute == numeroSecreto) {
        exibirTextoNaTela("h1", "Acertou!");
        let palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa";  /* Tentativa é maior que um? escreva tentavivas, se não escreva tentativa */
        let mensagemTentativas = `Parabéns, você acertou o número secreto com ${tentativas} ${palavraTentativa}`; /* váriável para armazenar frase */
        exibirTextoNaTela("p", mensagemTentativas); 
        document.getElementById("reiniciar").removeAttribute("disabled"); /* captura um ID (reiniciar) do documento, remove o atributo (disabled) dele */
    }
    else  {
        if (chute > numeroSecreto) {
            exibirTextoNaTela("p", "O número secreto é menor.");
        }
        else {
            exibirTextoNaTela("p", "O numero secreto é maior!");
        } 
        tentativas++
    }   limparCampo() /* função para limpar campo sendo chamada */
}   

function gerarNumeroAleatorio() {   /* função que gera e retorna um número aleatório */
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1); 
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length; /* length serve para obter o número de elementos de um array*/
    
    if (quantidadeDeElementosNaLista == numeroLimite) {
        listaDeNumerosSorteados = [];
    }
    
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {    /* método includes verifica o que está dentro da lista ou não */

        return gerarNumeroAleatorio(); /* recurssão,  */

    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);  /* coloca um número no final do array(lista) */
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido; /* vai retornar o número aleatório */
    } 
}

function limparCampo() {   /* função para limpar campo */
    chute = document.querySelector("input");
    chute.value ="";
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();  /* reinicia com um novo número aleatório */
    limparCampo(); /* limpa o campo de input */
    tentativas = 1;  /* seta a tentativa para 1 novamente */
    exibirMensagemInicial();
    document.getElementById("reiniciar").setAttribute("disabled", true); /* captura um ID (reiniciar) do documento, seta ele como disabled (desabilitado) */


}