const form = document.querySelector("#login-form");
const userInput = document.querySelector("#user");
const passwordInput = document.querySelector("#password");
const estadoTexto = document.querySelector("#estado");
const boton = form.querySelector("button");

let logueado = localStorage.getItem("logueado") === "true";
let usuario = localStorage.getItem("usuario") || "";

function renderizarUI() {
  if (logueado) {
    estadoTexto.textContent = `Estado: Logueado como ${usuario}`;
    boton.textContent = "Cerrar sesión";
    userInput.disabled = true;
    passwordInput.disabled = true;
  } else {
    estadoTexto.textContent = "Estado: No logueado";
    boton.textContent = "Iniciar sesión";
    userInput.disabled = false;
    passwordInput.disabled = false;
    userInput.value = "";
    passwordInput.value = "";
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!logueado) {
    if (userInput.value === "" || passwordInput.value === "") return;

    logueado = true;
    usuario = userInput.value;

    localStorage.setItem("logueado", "true");
    localStorage.setItem("usuario", usuario);
  } else {
    logueado = false;
    usuario = "";

    localStorage.removeItem("logueado");
    localStorage.removeItem("usuario");
  }

  renderizarUI();
});

// Render inicial al cargar la página
renderizarUI();