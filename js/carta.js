
function prepararCarta() {
    const carta = document.querySelector(".hoja-carta");

    carta.style.opacity = "0";

    requestAnimationFrame(() => {
        carta.style.animation = "none";
        void carta.offsetWidth;
        carta.style.animation = "aparecerCarta 1s ease both";
    });
}
