let amigos = []
let nomeSorteado = []

// Adiciona nome à lista de amigos
function adicionarAmigo() {
    const input = document.getElementById ('amigo')
    let nome = input.value.trim();


    if (nome === "") {
        alert ("Por favor, Insira um nome !!")
        return;
    }

    amigos.push(nome); // insere o nome no array
    atualizarLista(); // atualiza a exibição da lista na tela
    input.value = ""; // limpa o campo de entrada
}

// Atualiza o nome da amigos na tela
function atualizarLista() {
    const lista = document.getElementById ('listaAmigos');
    lista.innerHTML = '';

    amigos.forEach ((amigos, index) => {
        const li = document.createElement ('li');
        li.textContent = amigos + (index < amigos.lenght - 1 ? ',' : "");
        lista.appendChild(li);
    });
}

// sortear amigo e exibir o resultado
function sortearAmigo() {
    if (amigos.length === 0) {
        alert (" A lista está vazia !");
        return;
    }

    let indiceSorteado = Math.floor(Math.random() * amigos.length);
    
    let amigoSorteado = amigos[indiceSorteado];

    nomeSorteado.push(amigoSorteado); // armazenar o sorteado

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = "O amigo sorteado foi:" + nomeSorteado;

    nomeSorteado = []; // limpa a lista de sorteio
    atualizarLista(); // atualiza a tela
    lista.innerHTML = '';
}

