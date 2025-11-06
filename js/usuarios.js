function pegarUsuarios() {
  var lista = localStorage.getItem("usuarios");
  if (lista) {
    return JSON.parse(lista);
  } else {
    return [];
  }
}

function salvarUsuarios(lista) {
  localStorage.setItem("usuarios", JSON.stringify(lista));
}

function cadastrarUsuario(event) {
  event.preventDefault();

  var lista = pegarUsuarios();

  var novo = {
    id: Date.now(),
    nome: document.getElementById("nome").value,
    email: document.getElementById("email").value,
    senha: document.getElementById("senha").value
  };

  lista.push(novo);
  salvarUsuarios(lista);

  alert("Usuário cadastrado!");
  window.location.href = "list_usuario.html";
}

var formU = document.getElementById("formUsuarios");
if (formU) {
  formU.addEventListener("submit", cadastrarUsuario);
}

function listarUsuarios() {
  var corpo = document.getElementById("listaUsuarios");
  if (!corpo) return;

  var lista = pegarUsuarios();
  var html = "";

  for (var i = 0; i < lista.length; i++) {
    html +=
      "<tr>" +
      "<td>" + lista[i].id + "</td>" +
      "<td>" + lista[i].nome + "</td>" +
      "<td>" + lista[i].email + "</td>" +
      "</tr>";
  }

  corpo.innerHTML = html;
}

listarUsuarios();
