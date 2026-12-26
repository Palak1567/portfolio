// Buttons
const loginBtn = document.querySelector(".login-btn");
const signupBtn = document.querySelector(".signup-btn");
const getStartedBtn = document.querySelector(".primary-btn");

// Authentication elements
const authOverlay = document.getElementById("authOverlay");
const closeAuth = document.getElementById("closeAuth");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");

// Open Login Form
function openLogin() {
    authOverlay.style.display = "flex";
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
}

// Open Register Form
function openRegister() {
    authOverlay.style.display = "flex";
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
}

// Button Events
loginBtn.addEventListener("click", openLogin);
signupBtn.addEventListener("click", openRegister);
getStartedBtn.addEventListener("click", openRegister);

// Close Authentication Box
closeAuth.addEventListener("click", function () {
    authOverlay.style.display = "none";
});

// Switch Forms
showRegister.addEventListener("click", function (event) {
    event.preventDefault();
    openRegister();
});

showLogin.addEventListener("click", function (event) {
    event.preventDefault();
    openLogin();
});

// Close when clicking outside the box
authOverlay.addEventListener("click", function (event) {
    if (event.target === authOverlay) {
        authOverlay.style.display = "none";
    }
});

// Registration
registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const city = document.getElementById("regCity").value.trim();
    const password = document.getElementById("regPassword").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const existingUser = users.find(function (user) {
        return user.email === email;
    });

    if (existingUser) {
        alert("This email is already registered. Please login.");
        return;
    }

    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        city: city,
        password: password,
        skills: "",
        about: "",
        connections: []
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    alert("Account created successfully!");

    window.location.href = "dashboard.html";
});

// Login
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(function (item) {
        return item.email === email &&
               item.password === password;
    });

    if (!user) {
        alert("Invalid email or password.");
        return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));

    alert("Login successful!");

    window.location.href = "dashboard.html";
});