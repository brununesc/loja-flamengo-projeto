function pegarProdutos() {
  var lista = localStorage.getItem("produtos");
  if (lista) {
    return JSON.parse(lista);
  } else {
    return [];
  }
}

var id = localStorage.getItem("detalhesID");
var lista = pegarProdutos();

for (var i = 0; i < lista.length; i++) {
  if (lista[i].id == id) {
    document.getElementById("nome").innerHTML = lista[i].nome;
    document.getElementById("descricao").innerHTML = lista[i].descricao;
    document.getElementById("preco").innerHTML = lista[i].preco;
    document.getElementById("qtd").innerHTML = lista[i].qtd;
    document.getElementById("categoria").innerHTML = lista[i].categoria;
  }
}
