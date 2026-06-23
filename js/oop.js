class FeatureCard {
    constructor(imageSrc, title, description) {
        this.imageSrc = imageSrc;
        this.title = title;
        this.description = description;
    }

    // HTML kodni generatsiya qiluvchi metod (Polimorfizm va Enkapsulyatsiyaga misol)
    render() {
        return `
                <div class="col-md-4 col-sm-6 feature-card">
                    <img src="${this.imageSrc}" alt="${this.title}" class="feature-img">
                    <h5 class="feature-title">${this.title}</h5>
                    <p class="feature-text">${this.description}</p>
                </div>
            `;
    }
}

// 2. Klass asosida Obyektlar massivini yaratamiz (Instances)
const cardsData = [
    new FeatureCard(
        "image/oop1.png",
        "12 Airtype Seats",
        "Experience unmatched comfort with 12 Airtype Seats, where advanced ergonomics meet sleek design for your utmost satisfaction."
    ),
    new FeatureCard(
        "image/oop2.png",
        "Convenience",
        "Tailor your itinerary to suit your schedule, departing and arriving at times that best fit your plans."
    ),
    new FeatureCard(
        "image/oop3.png",
        "Luxury Shuttle Service",
        "Experience the ultimate in comfort and style with our luxury shuttle service between Bodrum and Kos!"
    ),
    new FeatureCard(
        "image/oop4.png",
        "Cruise Experience",
        "Our Cruise Experience offers passengers a unique journey as the vessel is equipped with Interceptors for best performance."
    ),
    new FeatureCard(
        "image/oop5.png",
        "Efficiency",
        "Direct travel minimizes delays and maximizes your precious vacation time."
    ),
    new FeatureCard(
        "image/oop6.png",
        "First Class Service",
        "Experience the luxury of First Class at sea with our shuttle service between Greece and Türkiye!"
    )
];

// 3. UI boshqaruvchi alohida klass (Abstraksiya)
class DOMRenderer {
    static renderCards(containerId, cardsArray) {
        const container = document.getElementById(containerId);
        let htmlContent = "";

        // Har bir obyektning render() metodini chaqiramiz
        cardsArray.forEach(card => {
            htmlContent += card.render();
        });

        container.innerHTML = htmlContent;
    }
}


// 4. OOP kodini ishga tushirish va kartalarni render qilish (Sahifa yuklanganda)
document.addEventListener("DOMContentLoaded", () => {
    DOMRenderer.renderCards("cards-container", cardsData);
});