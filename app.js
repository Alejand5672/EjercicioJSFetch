// Luis Alejandro Hernández Márquez (241424)
// Sistemas y tecnologías web - 2026
// prof: Ludwing Cano

// seccion A - arreglo de habilidades
const habilidades = ["JavaScript", "CSS", "HTML", "APIs", "Git"];


// seccion B - funcion que renderiza etiquetas
const mostrarEtiquetas = (lista) => {
    const contenedor = document.querySelector("#etiquetas");
    contenedor.innerHTML = "";

    lista.forEach((habilidad) => {
        const span = document.createElement("span");
        span.classList.add("etiqueta");
        span.textContent = habilidad;
        contenedor.appendChild(span);
    });
};


// seccion C - funcion que construye el perfil
const construirPerfil = (datos) => {
    return {
        nombre: datos.name,
        usuario: "@" + datos.login,
        email: datos.email || "No disponible",
        ciudad: datos.location || "Sin ubicación",
        avatar: datos.avatar_url
    };
};


// seccion D - funcion que actualiza el dom
const renderizarPerfil = (perfil) => {
    document.querySelector("#nombre").textContent = perfil.nombre;
    document.querySelector("#usuario").textContent = perfil.usuario;
    document.querySelector("#email").textContent = perfil.email;
    document.querySelector("#ciudad").textContent = perfil.ciudad;

    document.querySelector("#avatar").src = perfil.avatar;
};


// seccion E - fetch API
const cargarUsuarios = async () => {
    const mensaje = document.querySelector("#mensaje");

    try {
        mensaje.textContent = "Cargando...";

        const response = await fetch("https://api.github.com/users");
        const data = await response.json();

        const randomIndex = Math.floor(Math.random() * data.length);
        const usuario = data[randomIndex];

        const perfil = construirPerfil(usuario);

        renderizarPerfil(perfil);
        mostrarEtiquetas(habilidades);

        mensaje.textContent = "";

    } catch (error) {
        mensaje.textContent = "Error al cargar usuario";
    }
};

// seccion F - conectar boton
document.addEventListener("DOMContentLoaded", () => {
    document.querySelector("#btn").addEventListener("click", cargarUsuarios);
});