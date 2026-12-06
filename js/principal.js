
document.addEventListener("DOMContentLoaded", () => {

    // REFERENCIAS A LAS PANTALLAS
    const pantallas = {
        inicio: document.getElementById("pantallaInicio"),
        dialogo: document.getElementById("pantallaDialogo"),
        carta: document.getElementById("pantallaCarta"),
        final: document.getElementById("pantallaFinal")
    };

    // BOTONES
    const abrirRegalo = document.getElementById("abrirRegalo");
    const irCarta = document.getElementById("irCarta");
    const irSorpresa = document.getElementById("irSorpresa");
    const volverInicio = document.getElementById("volverInicio");

    const opciones = document.querySelectorAll(".boton-opcion");

    // CAMBIAR DE PANTALLA
    function cambiarPantalla(nombre) {
        Object.values(pantallas).forEach(pantalla => {
            pantalla.classList.remove("pantalla-activa");
        });

        pantallas[nombre].classList.add("pantalla-activa");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    // ABRIR REGALO
    abrirRegalo.addEventListener("click", () => {
        cambiarPantalla("dialogo");
    });

    // SELECCIONAR RESPUESTA
    opciones.forEach(boton => {
        boton.addEventListener("click", () => {
            const indice = Number(boton.dataset.opcion);

            mostrarDialogo(indice);
        });
    });

    // IR A LA CARTA
    irCarta.addEventListener("click", () => {
        cambiarPantalla("carta");
        prepararCarta();
    });

    // IR A LA SORPRESA
    irSorpresa.addEventListener("click", () => {
        cambiarPantalla("final");
    });

    // VOLVER AL INICIO
    volverInicio.addEventListener("click", () => {
        cambiarPantalla("inicio");

        // Reiniciar las opciones del diálogo
        document.getElementById("opcionesDialogo")
            .classList.remove("oculto");

        document.getElementById("irCarta")
            .classList.add("oculto");

        document.getElementById("textoDialogo").textContent =
            "¡Hola, Sabrina!";

        // Reiniciar la estrella
        document.getElementById("estrellaCorazon")
            .classList.remove("transformado");
    });

    // TRANSFORMACIÓN DE ESTRELLA A CORAZÓN
    setTimeout(() => {
        document.getElementById("estrellaCorazon")
            .classList.add("transformado");
    }, 1800);

    // CREAR PARTÍCULAS DEL FONDO
    const fondo = document.getElementById("fondoEstrellas");

    for (let i = 0; i < 65; i++) {
        const particula = document.createElement("span");

        particula.classList.add("particula");

        particula.style.left = Math.random() * 100 + "%";
        particula.style.top = Math.random() * 100 + "%";

        const tamanio = Math.random() * 3 + 1;

        particula.style.width = tamanio + "px";
        particula.style.height = tamanio + "px";

        particula.style.animationDelay =
            Math.random() * 4 + "s";

        fondo.appendChild(particula);
    }

});
