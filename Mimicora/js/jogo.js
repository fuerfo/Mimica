const palavraElemento =
document.getElementById("palavra");

const btnProxima =
document.getElementById("btnProxima");

const btnAnterior =
document.getElementById("btnAnterior");

const contador =
document.getElementById("contadorJogo");

const btnFavorito =
document.getElementById("btnFavorito");


let palavras = [];

let indiceAtual = -1;

let favoritos =
JSON.parse(
localStorage.getItem("favoritos") || "[]"
);


async function iniciar(){

    const resposta =
    await fetch("data/palavras.json");

    const banco =
    await resposta.json();


    const categorias =
    JSON.parse(
    localStorage.getItem("categoriasSelecionadas")
    ||"[]"
    );


    categorias.forEach(categoria=>{

        if(banco[categoria]){

            palavras.push(
                ...banco[categoria]
            );

        }

    });


    embaralhar(palavras);


    mostrarProxima();

}



function embaralhar(lista){

    for(
        let i=lista.length-1;
        i>0;
        i--
    ){

        const j =
        Math.floor(
        Math.random()*(i+1)
        );


        [
            lista[i],
            lista[j]
        ] =
        [
            lista[j],
            lista[i]
        ];

    }

}



function mostrar(texto){

    palavraElemento.animate(

        [
            {
                opacity:0,
                transform:"translateY(20px)"
            },

            {
                opacity:1,
                transform:"translateY(0)"
            }

        ],

        {
            duration:250
        }

    );


    palavraElemento.textContent =
    texto;


    atualizarFavorito();

}



function mostrarProxima(){

    if(indiceAtual >= palavras.length-1){

        mostrar("🎉 Fim!");

        return;

    }


    indiceAtual++;

    mostrar(
        palavras[indiceAtual]
    );


    atualizarContador();

}



function mostrarAnterior(){

    if(indiceAtual<=0)
    return;


    indiceAtual--;


    mostrar(
        palavras[indiceAtual]
    );


    atualizarContador();

}



function atualizarContador(){

    contador.textContent =
    `${indiceAtual+1} / ${palavras.length}`;

}



function atualizarFavorito(){

    const palavra =
    palavras[indiceAtual];


    if(
    favoritos.includes(palavra)
    ){

        btnFavorito.textContent =
        "★ Favoritado";

        btnFavorito.classList.add(
            "ativo"
        );

    }

    else{

        btnFavorito.textContent =
        "☆ Favoritar";

        btnFavorito.classList.remove(
            "ativo"
        );

    }

}



btnFavorito.onclick = ()=>{


    const palavra =
    palavras[indiceAtual];


    if(
    favoritos.includes(palavra)
    ){

        favoritos =
        favoritos.filter(
            item=>item!==palavra
        );

    }

    else{

        favoritos.push(
            palavra
        );

    }


    localStorage.setItem(
        "favoritos",
        JSON.stringify(favoritos)
    );


    atualizarFavorito();

};



btnProxima.onclick =
mostrarProxima;


btnAnterior.onclick =
mostrarAnterior;



document
.getElementById("btnInicio")
.onclick=()=>{

    window.location.href =
    "index.html";

};



document
.getElementById("btnReiniciar")
.onclick=()=>{

    location.reload();

};



iniciar();
