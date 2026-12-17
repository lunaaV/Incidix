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

            if (foundUser.rol === "administrador") {
                window.location.href = "admin.html";
            } else if (foundUser.rol === "tecnico") {
                window.location.href = "tech.html";
            } else {
                window.location.href = "users.html";
            }
            
            // Recordarme
            if (rememberCheckbox.checked) {
                localStorage.setItem("rememberedEmail", userName);
            } else {
                localStorage.removeItem("rememberedEmail");
            }
        }
    });
}

/* CHECKBOX RECUERDAME */
const rememberCheckbox = document.getElementById("rememberMe");
const emailInput = document.getElementById("email");
const savedEmail = localStorage.getItem("rememberedEmail");

if (savedEmail) {
    emailInput.value = savedEmail;
    rememberCheckbox.checked = true;
}

/* ENLACE ¿OLVIDASTE LA PASSWORD? */
/* ENLACE REGISTRARSE */