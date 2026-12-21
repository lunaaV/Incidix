// USUARIOS DE PRUEBA - JSON
if (localStorage.getItem("users") === null) {
    fetch("data/users.json")
        .then(function(respuesta) {
            return respuesta.json();
        })
        .then(function(datos) {
            localStorage.setItem(
                "users",
                JSON.stringify(datos.users)
            );
        });
}

/* LOGIN */
const formLogin = document.getElementById("form-login");

if (formLogin) {
    const btnLogin = document.getElementById("btn-login");
    const rememberCheckbox = document.getElementById("rememberMe");
    const emailInput = document.getElementById("email");
    const savedEmail = localStorage.getItem("rememberedEmail");

    /* CHECKBOX RECUERDAME */
    if (savedEmail) {
        emailInput.value = savedEmail;
        rememberCheckbox.checked = true;
    }

    btnLogin.addEventListener("click", function(event) {
        event.preventDefault();

        const userName = document.getElementById("email").value.trim();
        const userPassword = document.getElementById("pass").value;

        // VALIDACIÓN DE CAMPOS
        if (userName === "" || userPassword === "") {
            showToast("Te falta algún campo por rellenar.", "warning");
            return;
        }
        
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const registeredUsers = JSON.parse(localStorage.getItem("registeredUsers")) || [];

        const foundUser = users.concat(registeredUsers).find(function(u) {
            return u.email === userName && u.password === userPassword;
        });

        if (foundUser) {
            localStorage.setItem("usuarioActual", JSON.stringify(foundUser));

            // Recordarme
            if (rememberCheckbox.checked) {
                localStorage.setItem("rememberedEmail", userName);
            } else {
                localStorage.removeItem("rememberedEmail");
            }

            if (foundUser.rol === "administrador") {
                window.location.href = "admin.html";
            } else if (foundUser.rol === "tecnico") {
                window.location.href = "tech.html";
            } else {
                window.location.href = "users.html";
            }
        } else {
            showToast("Correo o contraseña incorrectos.", "error");
        }
    });
}

/* ENLACE ¿OLVIDASTE LA PASSWORD? */
const formForgot = document.getElementById("form-forgot");

if (formForgot) {
    const changedPass = document.getElementById("changed-pass");
    
    changedPass.addEventListener("click", function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const newPassword = document.getElementById("new-pass").value;
        const confirmPassword = document.getElementById("confirm-pass").value;

        if (newPassword !== confirmPassword) {
            showToast("Las contraseñas no coinciden.", "warning");
            return;
        }

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const foundUser = users.find(function(u) {
            return u.email === email;
        });

        if (!foundUser) {
            showToast("No existe ninguna cuenta con ese correo.", "error");
            return;
        }

        foundUser.password = newPassword;
        localStorage.setItem("users", JSON.stringify(users));
        
        showToast("Contraseña cambiada correctamente.", "success");
        setTimeout(function() {
            window.location.href = "dashboard.html";
        }, 2000);
    });
}

/* REGISTER */
const formRegister = document.getElementById("form-register");

if (formRegister) {
    const newAccount = document.getElementById("new-account");

    newAccount.addEventListener("click", function(event) {
        event.preventDefault();

        let valid = true;
        const name = document.getElementById("name").value.trim();
        const surname = document.getElementById("surname").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("pass").value;
        const confirmPassword = document.getElementById("pass2").value;

        if (name === "" || surname === "" || email === "" ||
            password === "" || confirmPassword === "") {
            showToast("Te falta algún campo por rellenar.", "warning");
            valid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showToast("Introduce un correo electrónico válido.", "warning");
            valid = false;
        } else if (password.length < 8) {
            showToast("La contraseña debe tener al menos 8 caracteres.", "warning");
            valid = false;
        } else if (password !== confirmPassword) {
            showToast("Las contraseñas no coinciden.", "warning");
            valid = false;
        }

        if (valid) {
            const users = JSON.parse(localStorage.getItem("users")) || [];
            const registeredUsers = JSON.parse(localStorage.getItem("registeredUsers")) || [];
            const allUsers = users.concat(registeredUsers);

            const emailExists = allUsers.some(function(user) {
                return user.email.toLowerCase() === email.toLowerCase();
            });

            if (emailExists) {
                showToast("Este correo ya está registrado.", "error");
            } else {
                const newUser = {
                    id: allUsers.length + 1,
                    nombre: name,
                    apellidos: surname,
                    email: email,
                    password: password,
                    rol: "usuario"
                };

                registeredUsers.push(newUser);
                localStorage.setItem("registeredUsers", JSON.stringify(registeredUsers));

                showToast("¡Cuenta creada correctamente!", "success");
                setTimeout(function() {
                    window.location.href = "dashboard.html";
                }, 2000);
            }
        }
    });
}