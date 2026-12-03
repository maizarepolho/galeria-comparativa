\\script.js primeira etapa//
const imagens = [
    {id: 1, Titulo:,Categoria:, URL:},
    {id: 2, Titulo:,Categoria:, URL:},
    {id: 3, Titulo:, Categoria:,URL:},
    {id: 4, Titulo:,Categoria:, URL:},
    {id: 5, Titulo:,Categoria:, URL:},
    {id: 6, Titulo:,Categoria:, URL:},
    {id: 7, Titulo:,Categoria:, URL:},
    {id: 8, Titulo:,Categoria:, URL:},
    {id: 9, Titulo:,Categoria:, URL:}
];


const galeria = document.getElementById("galeria");
const botoesFiltro = document.querySelectorAll("[data-filter]");
const modalElement = document.getElementById("imagemModal");
const modalBootstrap = new bootstrap.Modal(modalElement);
const modalTitulo = document.getElementById("modalTitulo");
const modalImagem = document.getElementById("modalImagem");


function renderizarGaleria(categoria = "todos") {
    galeria.innerHTML = "";


    const filtradas = categoria === "todos"
    ? imagens
    : imagens.filter(item => item.categiria === categoria);


    filtradas.forEach(item => {
        const col = document.createElement("div");
        col.className = "col";


        col.innerHTML = `
          <div class= "card h-100 shadow-sn">
             <img scr="" class= "" alt=""></img>
             <div class= "card-bordy">
              <h5 class= "card-title mb-0></h5>
            </div>
        </div>
        `;


        const imgCard = col.querySelector("img");
        imgCard.addEventListener("click", () => {
            modalTitulo.textContent = item.Titulo;
            modalImagem.scr = item.URL;
            modalImagem.alt = item.Titulo;
            modalBootstrap.show();
        });
        galeria.appendChild(col);
    });
}


botoesFiltro.forEach(botao => {
    botao.addEventListener("click", () => {
        botoesFiltro.forEach(btn => btn.classList.remove("active"));
        botao.classList.add("active");


        const categoriaSelecionada = botao.getAttribute("data-filter");
        renderizarGaleria(categoriaSelecionada);
    })
})




renderizarGaleria("todos");