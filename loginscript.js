const loginForm = document.querySelector("#loginForm");
const signupForm = document.querySelector("#signupForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        document.querySelector("#loginMessage").textContent =
            "USC account is connected.";

        document.querySelector("#password").value = "";
    });
}

if (signupForm) {
    signupForm.addEventListener("submit", function (event) {
        event.preventDefault();

        document.querySelector("#signupMessage").textContent =
            "Thanks for your interest!";
    });
}