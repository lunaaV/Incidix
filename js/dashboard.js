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
        const users = JSON.parse(localStorage.getItem("users")) || [];

        const foundUser = users.find(function(u) {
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
        }
    });
}

/* ENLACE ¿OLVIDASTE LA PASSWORD? */
const formForgot = document.getElementById("form-forgot");

if (formForgot) {
    const mensaje = document.getElementById("mensaje");

    formForgot.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const nueva = document.getElementById("new-pass").value;
        const repetida = document.getElementById("confirm-pass").value;

        if (nueva !== repetida) {
            mensaje.textContent = "Las contraseñas no coinciden.";
            mensaje.classList.remove("hidden");
            return;
        }

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const foundUser = users.find(function(u) {
            return u.email === email;
        });

        if (!foundUser) {
            mensaje.textContent = "No existe ninguna cuenta con ese correo.";
            mensaje.classList.remove("hidden");
            return;
        }

        foundUser.password = nueva;
        localStorage.setItem("users", JSON.stringify(users));
        alert("Contraseña cambiada correctamente");
        window.location.href = "dashboard.html";
    });
}