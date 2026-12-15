const form = document.querySelector("form");
const main = document.getElementById("main");
const emailSpan = document.getElementById("user-email");
const emailInput = document.getElementById("email");
const errorMessage = document.getElementById("error-message");
const thanksSubscribing = document.getElementById("thanks-subscribing");
const dismissMessage = document.getElementById("dismiss-message");
emailInput.focus();

form.addEventListener("submit", (event) => {
    event.preventDefault();
    emailInput.focus();
    if(!isValidEmail(emailInput)){
        errorMessage.hidden = false;
        emailInput.classList.add("input-error");
    } else {
        emailInput.classList.remove("input-error");
        errorMessage.hidden = true;
        main.hidden = true;
        thanksSubscribing.hidden = false;
        emailSpan.textContent = emailInput.value;
    }
});

dismissMessage.addEventListener("click", () => {
    thanksSubscribing.hidden = true;
    main.hidden = false;
    emailInput.value = "";
    emailInput.focus();
});

function isValidEmail(email){
    return (email.value.trim() != "") && (email.validity.valid);
}