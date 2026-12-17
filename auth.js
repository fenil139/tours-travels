function getUsers() {
    return JSON.parse(
        localStorage.getItem("users") || "[]"
    );
}

const registerForm =
    document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(e) {

        e.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value.toLowerCase().trim();
        let phone = document.getElementById("phone").value;
        let password = document.getElementById("password").value;
        let confirmPassword =
            document.getElementById("confirmPassword").value;

        let users = getUsers();

        if (password !== confirmPassword) {
            document.getElementById("registerMessage")
                .innerText = "Passwords do not match!";
            return;
        }

        let exists = users.find(user => user.email === email);

        if (exists) {
            document.getElementById("registerMessage")
                .innerText = "Email already registered!";
            return;
        }

        let user = {
            name: name,
            email: email,
            phone: phone,
            password: password
        };

        users.push(user);

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );

        alert("Registration Successful!");

        window.location.href = "login.html";
    });
}

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail")
            .value.toLowerCase().trim();

        const password = document.getElementById("loginPassword").value;

        const users = getUsers();

        const validUser = users.find(user =>
            user.email === email &&
            user.password === password
        );

        if (validUser) {
            sessionStorage.setItem(
                "currentUser",
                JSON.stringify({
                    name: validUser.name,
                    email: validUser.email,
                    phone: validUser.phone
                })
            );

            alert("Login Successful!");

            const redirect = sessionStorage.getItem("redirectAfterLogin");

            sessionStorage.removeItem("redirectAfterLogin");

            window.location.href = redirect || "index.html";

        } else {
            document.getElementById("loginMessage").innerText =
                "Invalid Email or Password!";
        }
    });
}