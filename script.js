
/*
 Universidad de Snake City
 Esta versión no utiliza datos reales.
 La conexión segura con Supabase todavía está pendiente.
*/

const formulario = document.getElementById("login-form");

if (formulario) {
    formulario.addEventListener("submit", function(event) {
        event.preventDefault();

        const mensaje = document.getElementById("mensaje");

        if (mensaje) {
            mensaje.textContent =
                "El inicio de sesión todavía no está activado. Se necesita configurar Supabase Auth y los permisos.";
        }
    });
}