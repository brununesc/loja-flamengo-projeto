function pegarProdutos() {
  var lista = localStorage.getItem("produtos");
  if (lista) return JSON.parse(lista);
  return [];
}

var produtos = pegarProdutos();
var area = document.getElementById("listaIndex");
var html = "";

for (var i = 0; i < produtos.length; i++) {
  html +=
    "<div class='col-md-4 mb-4'>" +
    "<div class='card p-3'>" +
    "<img src='" + produtos[i].imagem + "' class='product-img'>" +
    "<h5 class='mt-2'>" + produtos[i].nome + "</h5>" +
    "<p>R$ " + produtos[i].preco + "</p>" +
    "<button class='btn btn-flamengo' onclick='ver(" + produtos[i].id + ")'>Ver Detalhes</button>" +
    "</div>" +
    "</div>";
}

area.innerHTML = html;

function ver(id) {
  localStorage.setItem("detalhesID", id);
  window.location.href = "detalhes.html";
}
