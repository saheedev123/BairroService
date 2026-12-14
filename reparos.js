
const container = document.getElementById("reparosContainer");

let profissionaisReparos = [];

const BACKEND_URL =
    "https://bairroservices-backend.onrender.com";

const DEFAULT_PHOTO = "images/default-profile.png";


// Load registered home repair professionals
async function loadProfissionaisReparos() {
    try {
        container.innerHTML = "<p>Carregando profissionais...</p>";

        const response = await fetch(
            `${BACKEND_URL}/api/professionals`
        );

        if (!response.ok) {
            throw new Error("Não foi possível carregar os profissionais.");
        }

        const data = await response.json();

        // Only show home repair professionals
        profissionaisReparos = (data.professionals || []).filter(person =>
            (person.profession || "").toLowerCase() === "home-repairs"
        );

        displayProfissionaisReparos(profissionaisReparos);

    } catch (error) {
        console.error("Erro:", error);

        container.innerHTML = `
            <p>Não foi possã­vel carregar os profissionais de reparos.
            Verifique se o servidor estÃ¡ funcionando.</p>
        `;
    }
}


// Display home repair professional cards
function displayProfissionaisReparos(list) {

    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = `
            <p>Nenhum profissional de reparos encontrado nesta região.</p>
        `;
        return;
    }

    list.forEach(person => {

        const card = document.createElement("div");
        card.className = "professional-card";

        // Professional profile picture
        const photo = document.createElement("img");

        photo.className = "professional-photo";
photo.src = person.photoUrl
    ? (person.photoUrl.startsWith("http")
        ? person.photoUrl
        : `${BACKEND_URL}${person.photoUrl}`)
    : DEFAULT_PHOTO;

        photo.alt = `Foto de ${person.fullname || "Profissional"}`;

        photo.onerror = function () {
            this.onerror = null;
            this.src = DEFAULT_PHOTO;
        };

        // Professional information
        const info = document.createElement("div");
        info.className = "professional-info";

        const name = document.createElement("h3");
        name.textContent = person.fullname || "Profissional";

        const profession = document.createElement("p");
        profession.className = "profession-label";
        profession.textContent = "Reparos domÃ©sticos";

        // Genuine customer ratings
        const review = document.createElement("div");
        review.className = "review-summary";

        const stars = document.createElement("span");
        stars.className = "review-stars";

        const totalReviews = Number(person.reviewCount) || 0;
        const averageRating = Number(person.averageRating) || 0;

        const filledStars = totalReviews > 0
            ? Math.max(0, Math.min(5, Math.round(averageRating)))
            : 0;

        stars.textContent =
            "â˜…".repeat(filledStars) +
            "â˜†".repeat(5 - filledStars);

        const reviewText = document.createElement("span");
        reviewText.className = "review-text";

        reviewText.textContent = totalReviews > 0
            ? `${averageRating.toFixed(1)} (${totalReviews} ${
                totalReviews === 1 ? "avaliação" : "avaliações"
              })`
            : "Ainda sem avaliaÃ§Ãµes";

        review.append(stars, reviewText);

        // View professional profile
        const viewProfile = document.createElement("a");

        viewProfile.className = "view-profile-button";
        viewProfile.textContent = "Ver perfil";

        viewProfile.href =
            `professional-profile.html?id=${encodeURIComponent(person.id)}`;

        info.append(name, profession, review, viewProfile);

        card.append(photo, info);

        container.appendChild(card);
    });
}


// Search by name, neighborhood or service
function searchProfissionaisReparos() {

    const search = document
        .getElementById("searchInput")
        .value.trim()
        .toLowerCase();

    const results = profissionaisReparos.filter(person =>
        (person.fullname || "").toLowerCase().includes(search) ||
        (person.neighborhood || "").toLowerCase().includes(search) ||
        (person.serviceDescription || "").toLowerCase().includes(search)
    );

    displayProfissionaisReparos(results);
}


// Load professionals when page opens
loadProfissionaisReparos();
