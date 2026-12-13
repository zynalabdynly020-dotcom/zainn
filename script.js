let form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("تم إرسال الرسالة بنجاح");

    form.reset();

});