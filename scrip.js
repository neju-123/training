
// Get the login form
const form = document.querySelector("form");

// Handle form submission
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.querySelector(
        'input[type="text"]'
    ).value;

    const password = document.querySelector(
        'input[type="password"]'
    ).value;

    if (username === "" || password === "") {
        alert("Please fill in all fields!");
    } else {
        alert("Welcome, " + username + "!");
    }
});
