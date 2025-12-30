window.addEventListener("DOMContentLoaded", () => {
    let numero = 0;

    const sumar = document.getElementById("btn_sumar");
    const contador = document.getElementById("contador");
    const reiniciar = document.getElementById("btn_reset");
    const restar = document.getElementById("btn_restar");

    function actualizarVista() {
        contador.textContent = numero;
        restar.disabled = numero == 0;
    }

    sumar.addEventListener("click", () => {
        numero++;
        actualizarVista();
    })

    restar.addEventListener("click", () => {
        numero--;
        numero = Math.max(0, numero - 1);
        actualizarVista();
    })

    reiniciar.addEventListener("click", () => {
        numero = 0;
        actualizarVista();
    })

});
