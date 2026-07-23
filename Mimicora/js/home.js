const categoriasContainer = document.getElementById("categorias");
const contador = document.getElementById("totalPalavras");
const botao = document.getElementById("btnJogar");

let banco = {};
let categoriasSelecionadas = new Set(
    JSON.parse(localStorage.getItem("categoriasSelecionadas") || "[]")
);

async function carregarBanco() {

    const resposta = await fetch("data/palavras.json");

    banco = await resposta.json();

    criarCategorias();

}

function criarCategorias() {

    categoriasContainer.innerHTML = "";

    Object.entries(banco).forEach(([categoria, palavras]) => {

        const card = document.createElement("label");

        card.className = "categoria";

        if (categoriasSelecionadas.has(categoria)) {
            card.classList.add("selecionada");
        }

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = categoriasSelecionadas.has(categoria);

        checkbox.addEventListener("change", () => {

            if (checkbox.checked) {

                categoriasSelecionadas.add(categoria);

                card.classList.add("selecionada");

            } else {

                categoriasSelecionadas.delete(categoria);

                card.classList.remove("selecionada");

            }

            salvar();

            atualizarContador();

        });

        const texto = document.createElement("span");

        texto.textContent = `${categoria} (${palavras.length})`;

        card.appendChild(checkbox);

        card.appendChild(texto);

        categoriasContainer.appendChild(card);

    });

    atualizarContador();

}

function atualizarContador() {

    let total = 0;

    categoriasSelecionadas.forEach(cat => {

        total += banco[cat]?.length || 0;

    });

    contador.textContent = `${total} palavras disponíveis`;

    botao.disabled = total === 0;

}

function salvar() {

    localStorage.setItem(
        "categoriasSelecionadas",
        JSON.stringify([...categoriasSelecionadas])
    );

}

botao.addEventListener("click", () => {

    localStorage.setItem(
        "categoriasSelecionadas",
        JSON.stringify([...categoriasSelecionadas])
    );

    window.location.href = "jogo.html";

});

carregarBanco();

document
.getElementById("btnConfig")
.onclick=()=>{

window.location.href="config.html";

};