//*VARIABLES PRINCIPALES DEL HTML
const barraBusqueda = document.querySelector(".barra-de-busqueda");
const botonBusqueda = document.querySelector(".boton-de-busqueda");

//TODO: ESTADO GLOBAL: FAVORITOS (localStorage)
let favoritos = {};
const FAV_KEY = "mis_favoritos";

// Cargar favoritos al iniciar
function cargarFavoritos() {
    const raw = localStorage.getItem(FAV_KEY);
    if (!raw) return;
    try {
        favoritos = JSON.parse(raw);
    } catch (err) {
        console.error("Error parseando favoritos de localStorage:", err);
        favoritos = {};
    }
}
cargarFavoritos();

// Guardar favoritos en localStorage
function guardarFavoritos() {
    try {
        localStorage.setItem(FAV_KEY, JSON.stringify(favoritos));
    } catch (err) {
        console.error("No se pudieron guardar favoritos:", err);
    }
}

// Actualizar la UI de la sección "Mis Favoritos"
function actLstFavoritos() {
    const cont = document.querySelector(".Mis-Favoritos");
    const carrusel = document.querySelector('.carrusel-favoritos') ;  

    if (!cont || !carrusel) return;

    const items = Object.values(favoritos);

    if (items.length === 0) {
        cont.classList.add("oculto");
        carrusel.innerHTML = "";
        return;
    }

    cont.classList.remove("oculto");
    // carrusel.innerHTML = "<h3>Me gusta</h3>";

    carrusel.innerHTML = "";

    items.forEach((item) => {
        const card = document.createElement("article");
        card.classList.add("tarjeta-res-busqueda");

        const img = document.createElement("img");
        img.src = item.cover || "../img/fondo_proyetos.jpg";
        img.draggable = false;
        card.appendChild(img);

        const footer = document.createElement("footer");
        footer.classList.add("footer-tarjeta-res");

        // BOTÓN CORAZÓN
        const botonFav = document.createElement("a");
        botonFav.href = "#";
        botonFav.classList.add("btn-fav");

        const icono = document.createElement("img");
        icono.src = "../img/corazon_negro.png";
        icono.alt = "Me Gusta";
        icono.classList.add("icon_me_gusta");
        icono.draggable = false;

        botonFav.appendChild(icono);
        footer.appendChild(botonFav);

        // Evento para quitar favorito desde la sección
        botonFav.addEventListener("click", (e) => {
            e.preventDefault();

            delete favoritos[item.id]; // eliminar del objeto

            guardarFavoritos(); // guardar cambios
            actLstFavoritos();  // refrescar sección
            actLstCoraBusqueda() ; 
        });

        card.appendChild(footer);
        carrusel.appendChild(card);
    });
} // ← cierre correcto de la función

// Render inicial
actLstFavoritos();

//===============================
// BÚSQUEDA DE DEEZER
//===============================

function realizarBusqueda() {
    const busqueda = barraBusqueda.value;
    if (!busqueda) return;

    const url = `https://api.deezer.com/search?q=${encodeURIComponent(
        busqueda
    )}&output=jsonp&callback=mostrarResultados`;

    // Crear script para JSONP
    const script = document.createElement("script");
    script.src = url;
    document.body.appendChild(script);

    setTimeout(() => {
        document.body.removeChild(script);
    }, 10000);
}

botonBusqueda.addEventListener("click", realizarBusqueda);


//===============================
// RECIBIR RESULTADOS
//===============================

function mostrarResultados(respuesta) {
    if (!respuesta || !respuesta.data) {
        console.error("Respuesta inválida de Deezer:", respuesta);
        return;
    }

    const contenedor = document.querySelector(".Res-Busqueda");
    contenedor.innerHTML = "";

    respuesta.data.forEach((res) => {
        crarTarjetaResBusqueda(res);
    });
}


//===============================
// CREAR TARJETA DE RESULTADO
//===============================

function crarTarjetaResBusqueda(res) {
    const contador = document.querySelector(".Res-Busqueda");

    // Tarjeta
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta-res-busqueda");
    tarjeta.dataset.id = res.id; // corregido "="

    // Imagen
    const imgBusqueda = document.createElement("img");
    imgBusqueda.src =
        (res.album && res.album.cover_medium)
            ? res.album.cover_medium
            : "../img/fondo_proyetos.jpg";
    imgBusqueda.alt = res.title || "Portada";
    imgBusqueda.draggable = false;
    tarjeta.appendChild(imgBusqueda);

    // Footer
    const Footer = document.createElement("footer");
    Footer.classList.add("footer-tarjeta-res");

    // Botón favoritos
    const botonMeGusta = document.createElement("a");
    botonMeGusta.href = "#";
    botonMeGusta.classList.add("btn-fav");

    const imgMeGusta = document.createElement("img");
    imgMeGusta.alt = "Me Gusta";
    imgMeGusta.draggable = false;

    // Si ya es favorito → mostrar corazón negro
    if (favoritos[String(res.id)]) {
        imgMeGusta.src = "../img/corazon_negro.png";
    } else {
        imgMeGusta.src = "../img/corazon.png";
    }

    botonMeGusta.appendChild(imgMeGusta);
    Footer.appendChild(botonMeGusta);

    // Evento agregar/quitar favorito
    botonMeGusta.addEventListener("click", (e) => {
        e.preventDefault();

        const id = String(res.id);

        if (favoritos[id]) {
            delete favoritos[id];
            imgMeGusta.src = "../img/corazon.png";
        } else {
            favoritos[id] = {
                id: id,
                title: res.title,
                cover: (res.album && res.album.cover_medium)
                    ? res.album.cover_medium
                    : "../img/fondo_proyetos.jpg",
                preview: res.preview || "",
            };
            imgMeGusta.src = "../img/corazon_negro.png";
        }

        guardarFavoritos();
        actLstFavoritos();
    });

    // Botón Play
    const botonPlayLink = document.createElement("a");
    botonPlayLink.href = "#";

    const botonPlayImg = document.createElement("img");
    botonPlayImg.src = "../img/boton-de-play.png";
    botonPlayImg.alt = "Reproducir";
    botonPlayImg.draggable = false;

    botonPlayLink.appendChild(botonPlayImg);
    Footer.appendChild(botonPlayLink);

    tarjeta.appendChild(Footer);
    contador.appendChild(tarjeta);
}

function actLstCoraBusqueda() {
    document.querySelectorAll('.tarjeta-res-busqueda').forEach((tarjeta) => {
        const id = tarjeta.dataset.id ; 
        const img =  tarjeta.querySelector('.btn-fav img') ; 

        if (!img || !id) return ;
        if (favoritos[id]) {
            img.src = '../img/corazon_negro.png' ; 
        }else{
            img.src = '../img/corazon.png' ; 
        }

    }); 
} 