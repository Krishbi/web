function validateLoginForm() {
    let error = false;
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();
    if (username == "" || username == null) {
        document.getElementById("username_error").innerText = "*";
        error = true;
    }
    if (password == "" || password == null) {
        document.getElementById("password_error").innerText = "*";
        error = true;
    }
    if (error) {
        return false;
    }
    return true;
}
