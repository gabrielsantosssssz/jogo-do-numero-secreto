let listaDeNumerosSorteados = [];
let numeroLimite = 10;
// Gera um número aleatório e guarda na variável numeroSecreto
let numeroSecreto = NumeroAleatorio()
// Define o número inicial de tentativas como 1
let tentativas = 1 ; 

// Função que mostra um texto em uma tag do HTML
function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag); // seleciona a tag (ex: h1, p)
    campo.innerHTML = texto; // insere o texto dentro da tag
    resposivevoice.speak(texto, 'brazilian portuguese famele', 
   {rate: 1.2});
}

// Função que mostra a mensagem inicial do jogo
function exibirMensagemInicial() {
    exibirTextoNaTela('h1','jogo do numero secreto'); // mostra o título do jogo
    exibirTextoNaTela('p','escolha um numero de 1 a 10'); // mostra a instrução
}

// Chama a função para exibir as mensagens iniciais
exibirMensagemInicial();

// Função que é chamada quando o jogador faz um chute
function verificarChute() {
    let chute = document.querySelector('input').value // pega o valor digitado no campo

    // Verifica se o jogador acertou o número secreto
    if (chute == numeroSecreto){
        exibirTextoNaTela('h1','acertou!'); // mostra mensagem de acerto

        // Verifica se deve usar “tentativa” ou “tentativas”
        let palavraTentaviva = tentativas > 1 ? 'tentativas' : 'tentativa';

        // Cria a mensagem com o número de tentativas
        let mensagemTentativas = `voce descobriu o numero secreto com ${tentativas} ${palavraTentaviva}`
        
        // Mostra a mensagem na tela
        exibirTextoNaTela('p', mensagemTentativas);

        // Habilita o botão de reiniciar o jogo
        document.getElementById("reniciar").removeAttribute('disabled')
    
    } else {
        // Se o chute for maior que o número secreto
        if ( chute > numeroSecreto){ 
            exibirTextoNaTela('p', 'o numero secreto e menor ');
        } 
        // Se o chute for menor que o número secreto
        else {
            exibirTextoNaTela('p','o numero secreto e maior ');
        } 
        
        // Aumenta o número de tentativas em +1
        tentativas ++;
        // Limpa o campo de entrada para o próximo chute
        limparCampo()
    } 
}

// Função que apaga o valor digitado no campo de input
function limparCampo() {
    chute = document.querySelector('input'); // seleciona o campo input
    chute.value = ''; // apaga o valor digitado
}

// Função que gera um número aleatório entre 1 e 10
function NumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1); // gera e retorna o número
     let quantidadeDEElementosNaLista = listaDeNumerosSorteados.length;
    if (quantidadeDEElementosNaLista == 3) {
        listaDeNumerosSorteados = []
    }
    
    if(listaDeNumerosSorteados.includes(numeroEscolhido)){ 
     return NumeroAleatorio();
    }else{
        return numeroEscolhido;
        listaDeNumerosSorteados.push(numeroEscolhido);
       
     }
}
