async function initDashboard() {
    function byId(id) {
        return document.getElementById(id);
    }

    try {
        const asideResponse = await fetch("./dashboard-aside.html");
        const asideHTML = await asideResponse.text();

        const headerResponse = await fetch("./dashboard-header.html");
        const headerHTML = await headerResponse.text();

        byId("aside-container").innerHTML = asideHTML;
        byId("header-container").innerHTML = headerHTML;

        // SIDEBAR
        function toggleSidebar(open) {
            if (open === true) {
                byId("sidebar").classList.remove("-translate-x-full");
                byId("overlay").classList.remove("hidden");
            } else {
                byId("sidebar").classList.add("-translate-x-full");
                byId("overlay").classList.add("hidden");
            }
        }

        if (byId("openSidebar")) {
            byId("openSidebar").addEventListener("click", function() {
                toggleSidebar(true);
            });
        }
        if (byId("closeSidebar")) {
            byId("closeSidebar").addEventListener("click", function() {
                toggleSidebar(false);
            });
        }
        if (byId("overlay")) {
            byId("overlay").addEventListener("click", function() {
                toggleSidebar(false);
            });
        }

        // DROPDOWNS
        document.addEventListener("click", function(event) {
            const menus = [
                ["notificationBtn", "notificationDropdown"],
                ["userMenuBtn", "dropdownMenu"]
            ];

            menus.forEach(function(menu) {
                const button = byId(menu[0]);
                const panel = byId(menu[1]);

                if (button && panel) {
                    if (button.contains(event.target)) {
                        if (panel.classList.contains("hidden")) {
                            panel.classList.remove("hidden");
                        } else {
                            panel.classList.add("hidden");
                        }
                    } else if (panel.contains(event.target) === false) {
                        panel.classList.add("hidden");
                    }
                }
            });
        });

        // CURRENT PAGE
        const currentPage = location.pathname.split("/").pop();
        const links = document.querySelectorAll("#sidebar nav a");

        links.forEach(function(link) {
            if (link.getAttribute("href") === currentPage) {
                link.setAttribute("aria-current", "page");
            }
        });

        // LOGOUT
        byId("logoutBtn").addEventListener("click", function() {
            location.href = "./dashboard.html";
        });

    } catch (error) {
        console.error("Error inicializando dashboard:", error);
    }
}

document.addEventListener("DOMContentLoaded", initDashboard);