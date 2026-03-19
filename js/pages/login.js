const container = document.querySelector(".container");
const registerBtn = document.querySelector(".register__btn");
const loginBtn = document.querySelector(".login__btn");
const nome = document.getElementById("nome");
const email = document.getElementById("email");
let mensagem = document.getElementById("mensagemErro");
const idade = document.getElementById("idade");
const CPF = document.getElementById("CPF");
const register = document.getElementById("register");
const password = document.getElementById("password");
let confirmPassword = document.getElementById("confirmPassword");
const form = document.getElementById("form");
const msgError = document.getElementsByClassName("msgError")[0];

console.log(form)

registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});

//DEU CERTO
nome.addEventListener("input", (event) => {
  console.log("Nome digitado: ", event.target.value);
  const regex = /^[a-zA-ZÀ-ÿ\s]+$/;

  console.log(regex.test(event.target.value));

  if (event.target.value.length < 20) {
    console.log("O nome precisa ser maior que 3 caracteres!");
  }

  if (!regex.test(event.target.value)) {
    console.log("Nome inválido!");
  }
});

//DEU CERTO
email.addEventListener("input", (event) => {
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  console.log(regexEmail.test(event.target.value));

  if (!regexEmail.test(event.target.value)) {
    console.log("E-mail inválido!");
  }
});

// DEU CERTO
idade.addEventListener("input", (event) => {
  let idade = event.target.value.replace(/\D/g, "");
  console.log(idade);

  if (idade < 18) {
    // console.log("PRECISA SER MAIOR DE IDADE PARA SE CADASTRAR");
    alert("Você deve ter 18 anos ou mais para se cadastrar.");
    event.preventDefault();
  } else {
    console.log("IDADE VÁLIDA!");
  }
});

//DEU CERTO
CPF.addEventListener("input", (event) => {
  let valorCPF = event.target.value;

  // Remove tudo que não é número.
  valorCPF = valorCPF.replace(/\D/g, "");

  // Aceita apenas os primeiros 9 dí-gitos.
  valorCPF = valorCPF.substring(0, 11);

  // aplicando mascara do RG
  valorCPF = valorCPF.replace(/(\d{3})(\d)/, "$1.$2");
  valorCPF = valorCPF.replace(/(\d{3})(\d)/, "$1.$2");
  valorCPF = valorCPF.replace(/(\d{3})(\d)/, "$1-$2");

  event.target.value = valorCPF;

});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let msgErrorSenha = checkPassword(password.value);
  if (msgErrorSenha) {
    createDisplayMsgError(msgErrorSenha);
    return
  }

  if (!verificarSenhas()) {
    createDisplayMsgError("As senhas não são iguais");
    return
  }

  return;

});

const checkNome = () => {
  const nomeRegex = /^[a-zA-ZÀ-ÿ\s]+$/;

  return nomeRegex.test(nome.value);
};

function verificarSenhas() {
  return password.value === confirmPassword.value ? true : false;
}

function checkPassword(senha) {
  if(!/[A-Z]/.test(senha)){
    return `A senha precisa ter uma letra maiuscula!`
  }

  return null
}

const createDisplayMsgError = (mensagem) => {
  msgError.textContent = mensagem;

  setTimeout(() => {
    msgError.textContent = "";
  }, 5000);
};


