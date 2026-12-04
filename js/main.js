const frm = document.querySelector("form");
const cate = document.querySelector("#categoria");

const filmes = [
  {
    nome: "Homem Aranha",
    img: "img/cartaz-homem-aranha.jpg",
    categoria: "marvel",
  },
  {
    nome: "Deadpool",
    img: "img/cartaz-deadpool.jpeg",
    categoria: "marvel",
  },
  {
    nome: "Batman",
    img: "img/cartaz-batmam.jpg",
    categoria: "dc",
  },
  {
    nome: "Coringa",
    img: "img/cartaz-coringa.jpg",
    categoria: "dc",
  },
];

function filmesCartaz(listaFilmes) {
  const container = document.getElementById("grid-filmes");

  if (listaFilmes.length == 0) {
    container.innerHTML = `<p>Nenhum Filme foi Encontrado...</p>`;
    return;
  }

  const htmlFilmes = listaFilmes
    .map((filme) => {
      return `<div class="cards">
      <div class="div-img">
        <img src="${filme.img}">
      </div>
    <h1>${filme.nome}</h1>
    </div>
    `;
    })
    .join("");

  container.innerHTML = htmlFilmes;
}
filmesCartaz(filmes);

function filtrarFilmes() {
  const pesquisa = frm.inProcura.value.toLowerCase().trim();
  const categoria = cate.value;

  const filmesFiltrados = filmes.filter((filme) => {
    const bateNome = filme.nome.toLowerCase().includes(pesquisa);
    const bateCategoria = categoria === "" || filme.categoria === categoria;

    return bateNome && bateCategoria;
  });

  filmesCartaz(filmesFiltrados);
}

frm.addEventListener("submit", (e) => {
  e.preventDefault();
  filtrarFilmes();
});

cate.addEventListener("change", filtrarFilmes);
