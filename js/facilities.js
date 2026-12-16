document.querySelectorAll(".facilities-card").forEach(function (card) {
    card.addEventListener("click", function () {
        card.classList.toggle("selected");
    });
});
