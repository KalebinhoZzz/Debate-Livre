let topicos = {};  // { "Tópico": ["Comentário 1", "Comentário 2"] }

function adicionarTopico() {
    const input = document.getElementById("novoTopico");
    const nome = input.value.trim();
    if (!nome) {
        alert("Digite um nome para o tópico.");
        return;
    }

    if (topicos[nome]) {
        alert("Tópico já existe.");
        return;
    }

    topicos[nome] = [];
    input.value = "";
    atualizarListaTopicos();
    mostrarComentarios();
}

function atualizarListaTopicos() {
    const lista = document.getElementById("listaTopicos");
    lista.innerHTML = "";

    const disabledOption = document.createElement("option");
    disabledOption.text = "Escolha um tópico";
    disabledOption.disabled = true;
    disabledOption.selected = true;
    lista.appendChild(disabledOption);

    for (const nome in topicos) {
        const option = document.createElement("option");
        option.value = nome;
        option.text = nome;
        lista.appendChild(option);
    }
}

function mostrarComentarios() {
    const lista = document.getElementById("listaTopicos");
    const topico = lista.value;
    const areaComentarios = document.getElementById("comentarios");

    areaComentarios.innerHTML = "";

    if (!topicos[topico]) return;

    topicos[topico].forEach(c => {
        const div = document.createElement("div");
        div.textContent = "- " + c;
        areaComentarios.appendChild(div);
    });
}

function adicionarComentario() {
    const lista = document.getElementById("listaTopicos");
    const topico = lista.value;
    const input = document.getElementById("comentarioInput");
    const texto = input.value.trim();

    if (!topico || !topicos[topico]) {
        alert("Escolha um tópico válido.");
        return;
    }

    if (!texto) {
        alert("Digite um comentário.");
        return;
    }

    topicos[topico].push(texto);
    input.value = "";
    mostrarComentarios();
}
