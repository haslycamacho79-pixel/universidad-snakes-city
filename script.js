
const CORREO_ADMIN = "universidadsnakecity@gmail.com";
const PASSWORD_ADMIN = "Snake123";

document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("loginForm");

  if (!formulario) return;

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const correo = document.getElementById("correo").value.trim();
    const password = document.getElementById("password").value;

    if (
      correo === CORREO_ADMIN &&
      password === PASSWORD_ADMIN
    ) {
      alert("¡Bienvenida a la administración de USC!");
      window.location.href = "administracion.html";
    } else {
      alert("Correo o contraseña incorrectos.");
    }
  });
});