(function () {
    var items = Array.prototype.slice.call(document.querySelectorAll(".gallery-item"));
    var box = document.getElementById("lightbox");

    if (!items.length || !box) {
        return;
    }

    var image = document.getElementById("lightbox-image");
    var caption = document.getElementById("lightbox-caption");
    var closeBtn = document.getElementById("lightbox-close");
    var prevBtn = document.getElementById("lightbox-prev");
    var nextBtn = document.getElementById("lightbox-next");
    var current = 0;
    var opener = null;

    function show(index) {
        current = (index + items.length) % items.length;
        image.src = items[current].dataset.full;
        image.alt = items[current].dataset.caption;
        caption.textContent = items[current].dataset.caption;
    }

    function open(index) {
        opener = document.activeElement;
        show(index);
        box.hidden = false;
        document.body.style.overflow = "hidden";
        closeBtn.focus();
    }

    function close() {
        box.hidden = true;
        document.body.style.overflow = "";
        if (opener) {
            opener.focus();
        }
    }

    items.forEach(function (item, index) {
        item.addEventListener("click", function () {
            open(index);
        });
    });

    closeBtn.addEventListener("click", close);
    prevBtn.addEventListener("click", function () { show(current - 1); });
    nextBtn.addEventListener("click", function () { show(current + 1); });

    box.addEventListener("click", function (event) {
        if (event.target === box) {
            close();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (box.hidden) {
            return;
        }

        if (event.key === "Escape") {
            close();
        } else if (event.key === "ArrowLeft") {
            show(current - 1);
        } else if (event.key === "ArrowRight") {
            show(current + 1);
        } else if (event.key === "Tab") {
            var focusable = [closeBtn, prevBtn, nextBtn];
            var first = focusable[0];
            var last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });
})();
