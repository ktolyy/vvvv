const buttons = document.querySelectorAll("button");

buttons.forEach(function(button) {

    button.addEventListener("click", function () {

        const card = button.parentElement;

        const info = card.nextElementSibling;

        info.classList.toggle("show");
    });

});