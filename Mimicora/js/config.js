const voltar =
document.getElementById("voltar");


voltar.onclick = ()=>{

    window.location.href="index.html";

};



document
.getElementById("favoritos")
.onclick=()=>{

    alert(
    "Tela de favoritos será adicionada em breve ⭐"
    );

};



document
.getElementById("historico")
.onclick=()=>{

    alert(
    "Tela de histórico será adicionada em breve 📜"
    );

};



document
.getElementById("exportar")
.onclick=()=>{


    const dados = {

        favoritos:
        JSON.parse(
        localStorage.getItem("favoritos") || "[]"
        ),


        categorias:
        JSON.parse(
        localStorage.getItem("categoriasSelecionadas") || "[]"
        )

    };


    const arquivo =
    new Blob(
        [
            JSON.stringify(
                dados,
                null,
                2
            )
        ],
        {
            type:"application/json"
        }
    );


    const link =
    document.createElement("a");


    link.href =
    URL.createObjectURL(arquivo);


    link.download =
    "mimicora_backup.json";


    link.click();


};



document
.getElementById("importar")
.onclick=()=>{


document
.getElementById("arquivo")
.click();


};



document
.getElementById("arquivo")
.onchange=(evento)=>{


const arquivo =
evento.target.files[0];


const leitor =
new FileReader();



leitor.onload=()=>{


const dados =
JSON.parse(
leitor.result
);



if(dados.favoritos){

localStorage.setItem(
"favoritos",
JSON.stringify(
dados.favoritos
)
);

}



if(dados.categorias){

localStorage.setItem(
"categoriasSelecionadas",
JSON.stringify(
dados.categorias
)
);

}


alert(
"Backup restaurado com sucesso!"
);


};



leitor.readAsText(arquivo);


};