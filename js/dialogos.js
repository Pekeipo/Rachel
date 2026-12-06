
const dialogos = [
    {
        respuesta: "¡A ver qué preparaste!",
        mensaje: "¡Esa es la actitud! Espero que te guste esta pequeña sorpresa. 💙"
    },
    {
        respuesta: "Me da curiosidad...",
        mensaje: "Es normal tener curiosidad. Después de todo, no todos los días se recibe un regalo así."
    },
    {
        respuesta: "¡Sorpréndeme!",
        mensaje: "Entonces no diré nada más... algunas sorpresas se disfrutan mejor descubriéndolas."
    }
];

function mostrarDialogo(indice) {
    const texto = document.getElementById("textoDialogo");
    const opciones = document.getElementById("opcionesDialogo");
    const botonContinuar = document.getElementById("irCarta");

    if (!dialogos[indice]) return;

    texto.textContent = dialogos[indice].mensaje;

    opciones.classList.add("oculto");
    botonContinuar.classList.remove("oculto");
}
