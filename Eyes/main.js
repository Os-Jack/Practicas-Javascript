window.addEventListener("DOMContentLoaded", () => {
    const cuadros = document.querySelectorAll('.ojo');

    cuadros.forEach(cuadro => {
        cuadro.addEventListener('mouseenter', () => {
            cuadro.classList.add('hover');
        });

        cuadro.addEventListener('mouseleave', () => {
            cuadro.classList.remove('hover');
        });
    });
});