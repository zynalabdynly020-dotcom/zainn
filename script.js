"use strict";

const form = document.getElementById("contactForm");
const result = document.getElementById("result");

if (form && result) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        result.textContent = "تم التحقق من بيانات النموذج بنجاح.";
        result.style.color = "#176b35";

        form.reset();

    });

}
