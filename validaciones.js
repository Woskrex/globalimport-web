console.log("JS conectado");

const formulario = document.getElementById("formRegistro");

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();
    console.log("Formulario enviado, pero detenido con preventDefault");
});