const bookForm = document.getElementById("bookForm");

bookForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Your book details have been submitted successfully!");

    bookForm.reset();

});
const pickupForm = document.getElementById("pickupForm");

pickupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Your pickup request has been submitted successfully!");

    pickupForm.reset();

});
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Registration form submitted successfully!");

        registerForm.reset();
    });
}

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Login form submitted successfully!");

        loginForm.reset();
    });
}