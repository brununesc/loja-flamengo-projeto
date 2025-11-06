document.getElementById("btnEntrar").onclick = function () {
  var email = document.getElementById("email").value;
  var senha = document.getElementById("senha").value;

  var usuarios = localStorage.getItem("usuarios");

  if (!usuarios) {
    alert("Nenhum usuário cadastrado.");
    return;
  }

  var lista = JSON.parse(usuarios);
  var ok = false;

  for (var i = 0; i < lista.length; i++) {
    if (lista[i].email == email && lista[i].senha == senha) {
      ok = true;
    }
  }

  if (ok) {
    window.location.href = "index.html";
  } else {
    alert("E-mail ou senha incorretos!");
  }
};
