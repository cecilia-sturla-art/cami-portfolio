// NAVEGACIÓN VERTICAL

const scrollButton = document.getElementById("scroll-toggle");
const scrollArrow = document.getElementById("scroll-arrow");

let scrollDirection = "down";

// Detectar los extremos de la página
function updateScrollDirection() {

    const scrollPosition = window.scrollY;
    const windowHeight = window.innerHeight;
    const pageHeight = document.documentElement.scrollHeight;

    // Llegamos al final
    if (scrollPosition + windowHeight >= pageHeight - 10) {
        scrollDirection = "up";
        scrollArrow.textContent = "↑";
        scrollButton.setAttribute("aria-label", "Subir por la página");
    }

    // Volvimos al inicio
    else if (scrollPosition <= 10) {
        scrollDirection = "down";
        scrollArrow.textContent = "↓";
        scrollButton.setAttribute("aria-label", "Bajar por la página");
    }
}

// Acción del botón
scrollButton.addEventListener("click", function () {

    const movement = window.innerHeight * 0.85;

    if (scrollDirection === "down") {

        window.scrollBy({
            top: movement,
            behavior: "smooth"
        });

    } else {

        window.scrollBy({
            top: -movement,
            behavior: "smooth"
        });

    }

});

// Detectar el desplazamiento
window.addEventListener("scroll", updateScrollDirection);

// Comprobar posición inicial
updateScrollDirection();


document.querySelectorAll(".magazine-item").forEach(item => {

    const magazine = item.querySelector(".magazine-object");
    const instruction = item.querySelector(".magazine-instruction");

    let state = 0;

    magazine.addEventListener("click", () => {

        state = (state + 1) % 3;

        magazine.classList.toggle("is-unwrapped", state >= 1);
        magazine.classList.toggle("is-open", state === 2);

        if (state === 0) {
            instruction.textContent = "CLICK TO UNWRAP";
            magazine.setAttribute(
                "aria-label",
                "Retirar el envoltorio de la revista"
            );
        }

        if (state === 1) {
            instruction.textContent = "CLICK TO OPEN";
            magazine.setAttribute(
                "aria-label",
                "Abrir la revista y ver sus páginas"
            );
        }

        if (state === 2) {
            instruction.textContent = "CLICK TO CLOSE";
            magazine.setAttribute(
                "aria-label",
                "Cerrar la revista"
            );
        }

    });

});
