// Modal contatti: apertura e chiusura.

const overlay = document.getElementById("overlayContatti");
const apri = document.getElementById("apriContatti");
const chiudi = document.getElementById("chiudiContatti");

apri.addEventListener("click", function () {
    overlay.removeAttribute("hidden");
});

chiudi.addEventListener("click", function () {
    overlay.setAttribute("hidden", "");
});

// Chiusura cliccando sull'overlay scuro (fuori dal modal).
overlay.addEventListener("click", function (event) {
    if (event.target === overlay) {
        overlay.setAttribute("hidden", "");
    }
});