
const API_URL = "https://bairroservices-backend.onrender.com/api/professionals";
const API_BASE = "https://bairroservices-backend.onrender.com";

// Normalize text so searches ignore accents and uppercase/lowercase.
function normalizeText(value) {
    return String(value || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

// Match Portuguese service names with the English values
// that may be stored in users.json.
const serviceGroups = [
    ["eletricista", "eletricistas", "electrician", "electricians"],
    ["encanador", "encanadores", "plumber", "plumbers", "canalizador"],
    ["carpinteiro", "carpinteiros", "carpenter", "carpenters", "marceneiro"],
    ["limpeza", "cleaning", "faxina", "faxinas", "diarista", "diaristas"],
    ["reparos", "reparo", "home-repairs", "home repairs"]
];
function matchesService(professional, searchService) {
    if (!searchService) return true;

    const professionalInfo = normalizeText(
        `${professional.profession || ""} ${professional.serviceDescription || ""}`
    );

    const search = normalizeText(searchService);

    const matchingGroup = serviceGroups.find(group =>
        group.some(term => normalizeText(term) === search)
    );

    if (matchingGroup) {
        return matchingGroup.some(term =>
            professionalInfo.includes(normalizeText(term))
        );
    }

    return professionalInfo.includes(search);
}
  // Profile picture


function createProfessionalCard(professional) {
    const card = document.createElement("div");
    card.className = "professional-card";

    if (professional.photoUrl) {
        const image = document.createElement("img");

        image.src = professional.photoUrl.startsWith("http")
            ? professional.photoUrl
            : API_BASE + professional.photoUrl;

        image.alt = professional.fullname || "Profissional";

        image.onerror = function () {
            this.style.display = "none";
        };

        card.appendChild(image);
    }

    const name = document.createElement("h2");
    name.textContent = professional.fullname || "Profissional";
    card.appendChild(name);

    const professionNames = {
        electrician: "Eletricista",
        plumber: "Encanador",
        carpenter: "Carpinteiro",
        cleaning: "Serviços de limpeza",
        "home-repairs": "Reparos residenciais"
    };

    const profession = document.createElement("p");

    const professionValue = professionNames[
        (professional.profession || "").toLowerCase()
    ] || professional.profession || "Não informada";

    profession.textContent = "Profissão: " + professionValue;
    card.appendChild(profession);

    const neighborhood = document.createElement("p");
    neighborhood.textContent = "📍 " +
        (professional.neighborhood || "Bairro não informado");
    card.appendChild(neighborhood);

    if (professional.experience) {
        const experience = document.createElement("p");
        experience.textContent = "Experiência: " + professional.experience;
        card.appendChild(experience);
    }

    if (professional.serviceDescription) {
        const description = document.createElement("p");
        description.textContent = professional.serviceDescription;
        card.appendChild(description);
    }

    if (professional.averageRating !== null &&
        professional.averageRating !== undefined) {

        const rating = document.createElement("p");

        rating.textContent =
            `⭐ ${professional.averageRating} (${professional.reviewCount} avaliações)`;

        card.appendChild(rating);
    }

    const profileLink = document.createElement("a");

    profileLink.href =
        `professional-profile.html?id=${encodeURIComponent(professional.id)}`;

    profileLink.className = "profile-button";
    profileLink.textContent = "Ver perfil completo";

    card.appendChild(profileLink);

    if (professional.whatsappLink) {
        const contact = document.createElement("a");

        contact.href = professional.whatsappLink;
        contact.target = "_blank";
        contact.rel = "noopener noreferrer";
        contact.className = "contact-button";
        contact.textContent = "Entrar em contato pelo WhatsApp";

        card.appendChild(contact);
    }

    return card;
}

async function loadSearchResults() {
    const resultsContainer = document.getElementById("results");
    const searchSummary = document.getElementById("searchSummary");

    if (!resultsContainer || !searchSummary) {
        console.error("Search results elements were not found.");
        return;
    }

    const params = new URLSearchParams(window.location.search);

    const neighborhood = params.get("bairro") || "";
    const service = params.get("servico") || "";

    searchSummary.textContent =
        `Bairro: ${neighborhood || "Todos"} | Serviço: ${service || "Todos"}`;

    resultsContainer.textContent = "Procurando profissionais...";

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Não foi possível carregar os profissionais.");
        }

        const data = await response.json();

        const professionals = data.professionals || [];

        const filteredProfessionals = professionals.filter(professional => {
            const matchesNeighborhood = !neighborhood ||
                normalizeText(professional.neighborhood)
                    .includes(normalizeText(neighborhood));

            const matchesSelectedService = matchesService(
                professional,
                service
            );

            return matchesNeighborhood && matchesSelectedService;
        });

        resultsContainer.innerHTML = "";

        if (filteredProfessionals.length === 0) {
            const message = document.createElement("div");
            message.className = "message";
            message.textContent =
                "Nenhum profissional encontrado para sua busca. Tente outro bairro ou serviço.";

            resultsContainer.appendChild(message);
            return;
        }

        filteredProfessionals.forEach(professional => {
            resultsContainer.appendChild(
                createProfessionalCard(professional)
            );
        });

        searchSummary.textContent =
            `${filteredProfessionals.length} profissional(is) encontrado(s).`;

    } catch (error) {
        console.error("Search error:", error);

        resultsContainer.innerHTML = "";

        const message = document.createElement("div");
        message.className = "message";
        message.textContent =
            "Não foi possível carregar os resultados. Verifique se o servidor BairroServices está funcionando.";

        resultsContainer.appendChild(message);
    }
}

document.addEventListener("DOMContentLoaded", loadSearchResults);
