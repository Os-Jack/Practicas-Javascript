window.addEventListener("DOMContentLoaded", () => {
    // main.js
    const relojEl = document.getElementById("reloj");
    const fechaEl = document.getElementById("fecha");
    const btnToggle = document.getElementById("btn_toggle");
    const btnStop = document.getElementById("btn_stop");
    const btnStart = document.getElementById("btn_start");

    let timerId = null;
    let use24h = true;

    // Función que obtiene la hora y la muestra
    function actualizarReloj() {
        const ahora = new Date();

        let horas = ahora.getHours();
        const minutos = String(ahora.getMinutes()).padStart(2, "0");
        const segundos = String(ahora.getSeconds()).padStart(2, "0");

        let sufijo = "";
        if (!use24h) {
            sufijo = horas >= 12 ? " PM" : " AM";
            horas = horas % 12 || 12; 
        }

        // Mostrar hora (texto puro)
        relojEl.textContent = `${String(horas).padStart(2, "0")}:${minutos}:${segundos}${sufijo}`;

        // Mostrar fecha legible
        fechaEl.textContent = ahora.toLocaleDateString(); // usa la localización del navegador
    }

    // Iniciar el intervalo (cada 1000 ms)
    function startClock() {
        if (timerId) return; // ya está corriendo
        actualizarReloj(); // actualizar ahora mismo (evita 1s de espera)
        timerId = setInterval(actualizarReloj, 1000);
        btnStart.disabled = true;
        btnStop.disabled = false;
    }

    // Parar el reloj
    function stopClock() {
        if (!timerId) return;
        clearInterval(timerId);
        timerId = null;
        btnStart.disabled = false;
        btnStop.disabled = true;
    }

    // Alternar formato 24h/12h
    function toggleFormat() {
        use24h = !use24h;
        btnToggle.textContent = use24h ? "24h / 12h" : "24h / 12h";
        actualizarReloj();
    }

    // Conexión de botones
    btnToggle.addEventListener("click", toggleFormat);
    btnStop.addEventListener("click", stopClock);
    btnStart.addEventListener("click", startClock);

    // Inicializar
    startClock();

});