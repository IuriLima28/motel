let loginBox = document.getElementById("caixaLogin")
let registerBox = document.getElementById("caixaRegistro")

function telaRegistro() {
  loginBox.style.display = 'none';
  registerBox.style.display = 'block';
}

function entrar() {
  var login = document.getElementById("nome").value
  var senha = document.getElementById("senha").value
  if (login == "Iuri" && senha == "omaisfoda") {
    Swal.fire({
      title: "Login feito!",
      text: "voce é o fodão mesmo!",
      icon: "success"
    })

  } if (login == "Iuri" && senha != "omaisfoda") {
    Swal.fire({
      title: "Erro!",
      text: "Senha errada",
      icon: "error",
    })
  } else {
    Swal.fire({
      title: "Erro!",
      text: "NÃO É A MAMÃE!!!",
      icon: "error",
      footer: '<img src="mamae.jpg" alt="Custom image" style="width: 160px; height: 120px;">',
    });

  };
}
