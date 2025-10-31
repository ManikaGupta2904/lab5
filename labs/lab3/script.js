var users = JSON.parse(localStorage.getItem("users")) || {
    "manika01": "Password@123",
    "user123": "HelloWorld@12"
};
var emails = JSON.parse(localStorage.getItem("emails")) || [
    "manika@gmail.com",
    "user123@mail.com"
];
var emailRegex = /^[^\s@]+@[^\s@]+\.[a-z]{2,8}$/i;
var usernameRegex = /^[A-Za-z][A-Za-z0-9_]{2,}$/;
var passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!#%*?&]).{12,}$/;
function newMessage(id, text, color) {
    var el = document.getElementById(id);
    if (el) {
        el.textContent = text;
        el.style.color = color;
    }
}
function storeData() {
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("emails", JSON.stringify(emails));
}
var registerForm = document.getElementById("registerForm");
if (registerForm) {
    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();

        var email = document.getElementById("email").value.trim();
        var username = document.getElementById("username").value.trim();
        var password = document.getElementById("password").value;
        var confirm = document.getElementById("confirmPassword").value;

        if (!emailRegex.test(email)) return newMessage("message", "Enter a valid email", "red");
        if (!usernameRegex.test(username)) return newMessage("message", "Username must start with a letter and be 3+ chars", "red");
        if (emails.includes(email)) return showMessage("message", "Email already registered", "red");
        if (users[username]) return newMessage("message", "Username taken", "red");
        if (!passwordRegex.test(password)) return newMessage("message", "Password must have uppercase, lowercase, number, special char and 12+ chars", "red");
        if (password !== confirm) return newMessage("message", "Passwords do not match", "red");

        users[username] = password;
        emails.push(email);
        storeData();

        newMessage("message", "Registration done!", "green");
        registerForm.reset();
        
    });
}
var loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        var username = document.getElementById("loginUsername").value.trim();
        var password = document.getElementById("loginPassword").value;

        if (!users[username]) return showMessage("loginMessage", "Username not found", "red");
        if (users[username] !== password) return showMessage("loginMessage", "Incorrect password", "red");

        showMessage("loginMessage", "Login done!", "green");
    });
}

function listUsers() {
    var container = document.getElementById("userList");
    if (!container) return;
    container.innerHTML = "";
    for (var username in users) {
        var div = document.createElement("div");
        div.textContent = username + " (password hidden)";
        container.appendChild(div);
    }
}
listUsers();
