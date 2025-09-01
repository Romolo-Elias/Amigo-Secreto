
let listaDeAmigos = [];

function adicionar(){
    let nomeDoAmigo = document.getElementById('nome-amigo').value;
    nomeDoAmigo = nomeDoAmigo.toUpperCase()
    if (nomeDoAmigo === ''){
        alert('Insira um nome válido');
    }else if(listaDeAmigos.includes(nomeDoAmigo)){
        alert('Este nome já está na lista de sorteio'); 
    }else{
        listaDeAmigos.push(nomeDoAmigo);
    }

    const exibirNomeAmigos = document.getElementById('lista-amigos');
    exibirNomeAmigos.textContent = listaDeAmigos;
    document.getElementById('nome-amigo').value = '';
    
}

function sortear(){
    if (listaDeAmigos.length < 4){
        alert('Para realizar o sorteio, é necessário 4 participantes')
    }else{
        embaralha(listaDeAmigos);
        const listaSorteados = document.getElementById('lista-sorteio');

        for (let i = 0; i < listaDeAmigos.length; i ++ ){

            if (i == listaDeAmigos.length -1){
                listaSorteados.innerHTML = listaSorteados.innerHTML + listaDeAmigos[i] + '-->' + listaDeAmigos[0] + '<br>';
            }else{
                listaSorteados.innerHTML = listaSorteados.innerHTML + listaDeAmigos[i] + '-->' + listaDeAmigos[i + 1] + '<br>';
            }
    }
    }
    
}

function embaralha(lista) {

    for (let indice = lista.length; indice; indice--) {

        const indiceAleatorio = Math.floor(Math.random() * indice);

        // atribuição via destructuring
        [lista[indice - 1], lista[indiceAleatorio]] = 
            [lista[indiceAleatorio], lista[indice - 1]];
    }
}

function reiniciar(){
    listaDeAmigos = []
    document.getElementById('lista-amigos').innerHTML = '';
    document.getElementById('nome-amigo').value = '';
    document.getElementById('lista-sorteio').innerHTML = '';
}