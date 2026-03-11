const productsList = document.querySelector(".products-list");

products = [
  {
    img: "./src/assets/images/cookie.png",
    name: "Cookies",
    description:
      "Clássica receita Americana, feita com massa de baunilha e gotas de chocolate Callebaut.",
  },
  {
    img: "./src/assets/images/cinnamon_roll.png",
    name: "Cinnamon Roll",
    description:
      "Clássica receita Americana, feita com massa de baunilha e gotas de chocolate Callebaut.",
  },
  {
    img: "./src/assets/images/donuts.png",
    name: "Donuts",
    description:
      "Clássica receita Americana, feita com massa de baunilha e gotas de chocolate Callebaut.",
  },
  {
    img: "./src/assets/images/uva.png",
    name: "Uva do Amor",
    description:
      "Clássica receita Americana, feita com massa de baunilha e gotas de chocolate Callebaut.",
  },
  {
    img: "./src/assets/images/sonhos.png",
    name: "Sonhos",
    description:
      "Clássica receita Americana, feita com massa de baunilha e gotas de chocolate Callebaut.",
  },
  {
    img: "./src/assets/images/sfiha.png",
    name: "Esfirras",
    description:
      "Clássica receita Americana, feita com massa de baunilha e gotas de chocolate Callebaut.",
  },
  {
    img: "./src/assets/images/slice.png",
    name: "Bolos",
    description:
      "Clássica receita Americana, feita com massa de baunilha e gotas de chocolate Callebaut.",
  },
  {
    img: "./src/assets/images/frios.png",
    name: "Pão de Frios",
    description:
      "Clássica receita Americana, feita com massa de baunilha e gotas de chocolate Callebaut.",
  },
];

const listProducts = (product) => {
  productsList.insertAdjacentHTML(
    "beforeend",
    `
      <li class="products-card">
        <div class="card-img">
          <img src="${product.img}" alt="cookies" />
        </div>
        <div class="card-info">
          <h3>${product.name}</h3>
          <p>
            ${product.description}
          </p>
        </div>
        <div class="card-dots"></div>
      </li>
    `,
  );
};

products.forEach((item) => {
  listProducts(item);
});
