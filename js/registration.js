(function () {
    var form = document.getElementById("sportsForm");
    var message = document.getElementById("formMessage");

    if (!form || !message) {
        return;
    }

    var sportField = document.getElementById("sport");
    var requested = new URLSearchParams(window.location.search).get("sport");

    if (requested && sportField) {
        Array.prototype.forEach.call(sportField.options, function (option) {
            if (option.value.toLowerCase() === requested.toLowerCase()) {
                sportField.value = option.value;
            }
        });
    }

    function fail(field, text) {
        message.className = "form-message error";
        message.textContent = text;
        field.setAttribute("aria-invalid", "true");
        field.focus();
    }

    form.addEventListener("input", function (event) {
        event.target.removeAttribute("aria-invalid");
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        form.querySelectorAll("[aria-invalid]").forEach(function (field) {
            field.removeAttribute("aria-invalid");
        });

        var fullname = document.getElementById("fullname");
        var regno = document.getElementById("regno");
        var course = document.getElementById("course");
        var year = document.getElementById("year");
        var email = document.getElementById("email");
        var phone = document.getElementById("phone");
        var experience = document.getElementById("experience");

        if (fullname.value.trim().length < 3) {
            return fail(fullname, "Please enter your full name.");
        }

        if (regno.value.trim().length < 3) {
            return fail(regno, "Please enter a valid registration number.");
        }

        if (course.value.trim().length < 2) {
            return fail(course, "Please enter your course.");
        }

        if (!year.value) {
            return fail(year, "Please select your year of study.");
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
            return fail(email, "Please enter a valid email address.");
        }

        if (!/^\+?[0-9]{10,13}$/.test(phone.value.replace(/[\s-]/g, ""))) {
            return fail(phone, "Please enter a valid phone number.");
        }

        if (!sportField.value) {
            return fail(sportField, "Please choose a sport.");
        }

        if (!experience.value) {
            return fail(experience, "Please select your experience level.");
        }

        message.className = "form-message success";
        message.textContent = "Registration submitted successfully!";
        form.reset();
    });
})();
