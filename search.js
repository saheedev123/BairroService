
function searchServices() {
    const neighborhood = document
        .getElementById("neighborhood")
        .value.trim();

    const service = document
        .getElementById("service")
        .value.trim();

    if (!neighborhood && !service) {
        alert("Digite seu bairro ou o serviço que procura.");
        return;
    }

    const searchParams = new URLSearchParams({
        bairro: neighborhood,
        servico: service
    });

    window.location.href = `buscar.html?${searchParams.toString()}`;
}

// Allow users to press Enter to search
document.addEventListener("DOMContentLoaded", function () {
    ["neighborhood", "service"].forEach(id => {
        const field = document.getElementById(id);

        if (field) {
            field.addEventListener("keydown", function (event) {
                if (event.key === "Enter") {
                    searchServices();
                }
            });
        }
    });
});

