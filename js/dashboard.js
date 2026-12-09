/* LOGIN */
const formLogin = document.getElementById("form-login");

if (formLogin) {
    const btnLogin = document.getElementById("btn-login");
    btnLogin.addEventListener("click", function(event) {
        event.preventDefault();

        const userName = document.getElementById("email").value.trim();
        const userPassword = document.getElementById("pass").value;
        const users = JSON.parse(localStorage.getItem("usuarios")) || [];

        const foundUser = users.find(function(u) {
            return u.email === userName && u.password === userPassword;
        });

        if (foundUser) {
            localStorage.setItem("usuarioActual", JSON.stringify(foundUser));

            if (foundUser.rol === "administrador") {
                window.location.href = ".html";

            } else if (foundUser.rol === "tecnico") {
                window.location.href = ".html";

            } else {
                window.location.href = ".html";
            }
        }
    });
}

/* CHECKBOX RECUERDAME */
/* ENLACE ¿OLVIDASTE LAS PASSWORD? */
/* ENLACE REGISTRARSE */