let solicitudes = [
    {
        nombre: "Sofía Bennet",
        tipo: "Beca académica",
        carrera: "Medicina",
        estado: "Pendiente"
    },
    {
        nombre: "Valentina Rose",
        tipo: "Beca económica",
        carrera: "Derecho",
        estado: "Aprobada"
    }
];

function mostrarSolicitudes() {
    const lista = document.getElementById("lista-solicitudes");

    if (!lista) return;

    lista.innerHTML = "";

    solicitudes.forEach((solicitud, indice) => {
        lista.innerHTML += `
            <article>
                <h3>${solicitud.nombre}</h3>
                <p>${solicitud.tipo}</p>
                <p>Carrera: ${solicitud.carrera}</p>
                <p>Estado: ${solicitud.estado}</p>

                <button onclick="cambiarEstado(${indice}, 'Aprobada')">
                    Aprobar
                </button>

                <button onclick="cambiarEstado(${indice}, 'Rechazada')">
                    Rechazar
                </button>
            </article>
        `;
    });

    document.getElementById("total").textContent = solicitudes.length;
    document.getElementById("pendientes").textContent =
        solicitudes.filter(s => s.estado === "Pendiente").length;
    document.getElementById("aprobadas").textContent =
        solicitudes.filter(s => s.estado === "Aprobada").length;
    document.getElementById("rechazadas").textContent =
        solicitudes.filter(s => s.estado === "Rechazada").length;
}

function cambiarEstado(indice, estado) {
    solicitudes[indice].estado = estado;
    mostrarSolicitudes();
}

mostrarSolicitudes();