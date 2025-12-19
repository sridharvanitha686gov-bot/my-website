document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault(); // stop page refresh

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Store data in localStorage
    localStorage.setItem("username", username);
    localStorage.setItem("password", password);

    alert("Username and Password stored in Local Storage ✅");

    // Clear form
    this.reset();
});
