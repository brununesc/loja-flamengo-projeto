function pegarProdutos() {
  var lista = localStorage.getItem("produtos");
  if (lista) {
    return JSON.parse(lista);
  } else {
    return [];
  }
}

function salvar(lista) {
  localStorage.setItem("produtos", JSON.stringify(lista));
}

function cadastrar(event) {
  event.preventDefault();

  var lista = pegarProdutos();

  var novo = {
    id: Date.now(),
    nome: document.getElementById("nome").value,
    preco: document.getElementById("preco-un").value,
    descricao: document.getElementById("descricao").value,
    categoria: document.getElementById("categoria").value,
    qtd: document.getElementById("qtd").value,
    imagem: document.getElementById("imagem").value
  };

  lista.push(novo);
  salvar(lista);

  alert("Produto cadastrado!");
  window.location.href = "list_produtos.html";
}

var form = document.getElementById("formProdutos");
if (form) {
  form.addEventListener("submit", cadastrar);
}

function listar() {
  var corpo = document.getElementById("listaProdutos");
  if (!corpo) return;

  var lista = pegarProdutos();
  var html = "";

  for (var i = 0; i < lista.length; i++) {
    html +=
      "<tr>" +
      "<td>" + lista[i].id + "</td>" +
      "<td>" + lista[i].nome + "</td>" +
      "<td>" + lista[i].categoria + "</td>" +
      "<td>R$ " + lista[i].preco + "</td>" +
      "<td>" + lista[i].qtd + "</td>" +
      "<td>" +
      "<button class='btn btn-dark btn-sm' onclick='ver(" + lista[i].id + ")'>Ver</button> " +
      "<button class='btn btn-warning btn-sm' onclick='editar(" + lista[i].id + ")'>Editar</button> " +
      "<button class='btn btn-danger btn-sm' onclick='excluir(" + lista[i].id + ")'>Excluir</button>" +
      "</td>" +
      "</tr>";
  }

  corpo.innerHTML = html;
}

listar();

function excluir(id) {
  var lista = pegarProdutos();
  var nova = [];

  for (var i = 0; i < lista.length; i++) {
    if (lista[i].id != id) nova.push(lista[i]);
  }

  salvar(nova);
  listar();
}

function ver(id) {
  localStorage.setItem("detalhesID", id);
  window.location.href = "detalhes.html";
}

function buscar() {
  var texto = document.getElementById("campoBusca").value.toLowerCase();
  var lista = pegarProdutos();
  var html = "";

  for (var i = 0; i < lista.length; i++) {
    if (lista[i].nome.toLowerCase().indexOf(texto) > -1) {
      html +=
        "<tr>" +
        "<td>" + lista[i].id + "</td>" +
        "<td>" + lista[i].nome + "</td>" +
        "<td>" + lista[i].categoria + "</td>" +
        "<td>R$ " + lista[i].preco + "</td>" +
        "<td>" + lista[i].qtd + "</td>" +
        "<td>" +
        "<button class='btn btn-dark btn-sm' onclick='ver(" + lista[i].id + ")'>Ver</button> " +
        "<button class='btn btn-warning btn-sm' onclick='editar(" + lista[i].id + ")'>Editar</button> " +
        "<button class='btn btn-danger btn-sm' onclick='excluir(" + lista[i].id + ")'>Excluir</button>" +
        "</td>" +
        "</tr>";
    }
  }

  document.getElementById("listaProdutos").innerHTML = html;
}
