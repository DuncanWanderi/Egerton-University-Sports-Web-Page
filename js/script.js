(function () {
    var toggle = document.getElementById("menu-toggle");
    var navbar = document.getElementById("navbar");

    if (!toggle || !navbar) {
        return;
    }

    function setMenu(open) {
        navbar.classList.toggle("open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.innerHTML = open ? "&#10005;" : "&#9776;";
    }

    toggle.addEventListener("click", function () {
        setMenu(!navbar.classList.contains("open"));
    });

    navbar.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            setMenu(false);
        });
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && navbar.classList.contains("open")) {
            setMenu(false);
            toggle.focus();
        }
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 1000) {
            setMenu(false);
        }
    });
})();
