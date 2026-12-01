
document.addEventListener("DOMContentLoaded", function () {
    const token = sessionStorage.getItem("bairroToken");
    const savedUser = sessionStorage.getItem("bairroUser");

    if (!token || !savedUser) {
        return;
    }

    let user;

    try {
        user = JSON.parse(savedUser);
    } catch (error) {
        console.error("Could not read saved user:", error);
        return;
    }

    const buttonsContainer = document.querySelector(".bs-hero-buttons");

    if (!buttonsContainer) return;

    buttonsContainer.innerHTML = "";

    const welcome = document.createElement("span");
    welcome.textContent = `Olá, ${user.fullname || "usuário"}!`;
    welcome.className = "bs-welcome-message";

    const dashboard = document.createElement("a");
    dashboard.className = "bs-btn bs-btn-primary";
    dashboard.textContent = "Minha Conta";

    if (user.accountType === "customer") {
        dashboard.href = "customer-dashboard.html";
    } else if (user.accountType === "business") {
        dashboard.href = "smallbusiness-dashboard.html";
    } else if (user.accountType === "professional") {
        dashboard.href = "professional-dashboard.html";
    } else {
        return;
    }

    const logout = document.createElement("button");
    logout.className = "bs-btn bs-btn-outline";
    logout.textContent = "Sair";

    logout.addEventListener("click", function () {
        sessionStorage.removeItem("bairroToken");
        sessionStorage.removeItem("bairroUser");
        window.location.reload();
    });

    buttonsContainer.append(welcome, dashboard, logout);
});
