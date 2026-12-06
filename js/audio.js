
const musica = document.getElementById("musicaFondo");
const botonMusica = document.getElementById("botonMusica");

let musicaActiva = false;

botonMusica.addEventListener("click", async () => {
    if (!musicaActiva) {
        try {
            await musica.play();

            musicaActiva = true;
            botonMusica.textContent = "♫ Pausar música";
        } catch (error) {
            botonMusica.textContent = "No se pudo reproducir";
            console.error("No se pudo reproducir el audio:", error);
        }
    } else {
        musica.pause();

        musicaActiva = false;
        botonMusica.textContent = "♫ Activar música";
    }
});
