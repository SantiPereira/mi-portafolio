// Datos para cada mini proyecto
const infoProyectos = {
  proyecto1: {
    titulo: "Mi Música ",
    descripcion: `
    <p>
  Mi musica es una aplicación web interactiva que permite explorar música mediante la API de Deezer. 
  El usuario puede buscar artistas, canciones o álbumes, ver los resultados en una lista visual y 
  reproducir un fragmento de cada canción directamente desde la interfaz. Además, puede marcar sus 
  favoritos con un botón de “me gusta”, que se guarda en el navegador para futuras visitas.
    </p>
                  `
  },
  proyecto2: {
    titulo: "Proyecto 2",
    descripcion: "Descripción breve del proyecto 2."
  },
  proyecto3: {
    titulo: "Proyecto 3",
    descripcion: "Descripción breve del proyecto 3."
  }
};

// Elementos del modal
const modal = document.getElementById("modal-info");
const titulo = document.getElementById("modal-titulo");
const descripcion = document.getElementById("modal-descripcion");
const cerrar = document.querySelector(".cerrar");

// Abrir modal desde cada botón
document.querySelectorAll(".info-btn").forEach(boton => {
  boton.addEventListener("click", () => {
    const id = boton.dataset.proyecto;
    titulo.textContent = infoProyectos[id].titulo;
    descripcion.innerHTML = infoProyectos[id].descripcion;
    modal.style.display = "block";
    document.body.classList.add("modal-abierto");
  });
});

// Cerrar modal
cerrar.onclick = () => {
  modal.style.display = "none";
  document.body.classList.remove("modal-abierto");
};

window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
    document.body.classList.remove("modal-abierto");
  }
};
