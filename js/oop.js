/**
 * FeatureCard klassi - har bir karta uchun shablon (Blueprint)
 * Bu klass Enkapsulatsiya tamoyilini ko'rsatadi:
 * ma'lumot va logika bitta joyda jamlangan
 */
 class FeatureCard {

    /**
     * Konstruktor - yangi FeatureCard obyekti yaratilganda avtomatik chaqiriladi
     * @param {string} imageSrc - Karta rasmi manzili (masalan: "image/oop1.png")
     * @param {string} title - Karta sarlavhasi
     * @param {string} description - Karta tavsifi
     */
    constructor(imageSrc, title, description) {
        this.imageSrc = imageSrc;       // Rasmning URL manzilini saqlaydi
        this.title = title;             // Sarlavhani saqlaydi
        this.description = description; // Tavsif matnini saqlaydi
    }

    /**
     * render() - Obyekt ma'lumotlarini HTML kodga aylantiradi
     * Bu Polimorfizm tamoyiliga misol: har bir obyekt o'zining
     * render() metodini chaqirib, o'z HTML ini qaytaradi
     * @returns {string} - Tayyor HTML string
     */
    render() {
        // Template literal (` `) yordamida HTML ichiga
        // obyekt xususiyatlarini ${} orqali kiritamiz
        return `
            <div class="col-md-4 col-sm-6 feature-card">
                <!-- this.imageSrc va this.title dan olingan qiymatlar -->
                <img src="${this.imageSrc}" alt="${this.title}" class="feature-img">

                <!-- this.title dan olingan sarlavha -->
                <h5 class="feature-title">${this.title}</h5>

                <!-- this.description dan olingan tavsif matni -->
                <p class="feature-text">${this.description}</p>
            </div>
        `;
    }
}


/**
 * cardsData - FeatureCard klassidan yaratilgan obyektlar massivi
 * "new FeatureCard(...)" har safar yangi, mustaqil obyekt yaratadi
 * Bu Instantiation (Namuna olish) tamoyiliga misol
 */
const cardsData = [

    // 1-obyekt: Airtype Seats kartasi
    new FeatureCard(
        "image/oop1.png",                   // imageSrc parametri
        "12 Airtype Seats",                 // title parametri
        "Experience unmatched comfort with 12 Airtype Seats, where advanced ergonomics meet sleek design for your utmost satisfaction." // description parametri
    ),

    // 2-obyekt: Convenience kartasi
    new FeatureCard(
        "image/oop2.png",
        "Convenience",
        "Tailor your itinerary to suit your schedule, departing and arriving at times that best fit your plans."
    ),

    // 3-obyekt: Luxury Shuttle Service kartasi
    new FeatureCard(
        "image/oop3.png",
        "Luxury Shuttle Service",
        "Experience the ultimate in comfort and style with our luxury shuttle service between Bodrum and Kos!"
    ),

    // 4-obyekt: Cruise Experience kartasi
    new FeatureCard(
        "image/oop4.png",
        "Cruise Experience",
        "Our Cruise Experience offers passengers a unique journey as the vessel is equipped with Interceptors for best performance."
    ),

    // 5-obyekt: Efficiency kartasi
    new FeatureCard(
        "image/oop5.png",
        "Efficiency",
        "Direct travel minimizes delays and maximizes your precious vacation time."
    ),

    // 6-obyekt: First Class Service kartasi
    new FeatureCard(
        "image/oop6.png",
        "First Class Service",
        "Experience the luxury of First Class at sea with our shuttle service between Greece and Türkiye!"
    )
];


/**
 * DOMRenderer klassi - sahifaga HTML chiqarish uchun yordamchi klass
 * Bu Abstraksiya tamoyilini ko'rsatadi:
 * murakkab render logikasi yashiringan, faqat oddiy interfeys ochiq
 *
 * static metod ishlatilgani uchun "new DOMRenderer()" kerak emas,
 * to'g'ridan-to'g'ri DOMRenderer.renderCards() deb chaqiladi
 */
class DOMRenderer {

    /**
     * renderCards() - Kartalar massivini HTMLga aylantirib, sahifaga joylashtiradi
     * @param {string} containerId - HTML dagi element ID si (masalan: "cards-container")
     * @param {Array} cardsArray   - FeatureCard obyektlari massivi
     */
    static renderCards(containerId, cardsArray) {

        // HTML dan "cards-container" ID li elementni topamiz
        const container = document.getElementById(containerId);

        // Barcha kartalarning HTML ini yig'ish uchun bo'sh string
        let htmlContent = "";

        // Massivdagi har bir FeatureCard obyektini aylanib chiqamiz
        cardsArray.forEach(card => {
            // Har bir obyektning render() metodini chaqirib,
            // qaytgan HTML ni umumiy stringga qo'shamiz
            htmlContent += card.render();
        });

        // Yig'ilgan barcha HTML ni container ichiga joylashtirish
        // Bu sahifada kartalarni ko'rinadigan qiladi
        container.innerHTML = htmlContent;
    }
}


/**
 * DOMContentLoaded event - sahifa to'liq yuklangandan keyin ishga tushadi
 * Bu muhim: agar sahifa yuklanmagan bo'lsa, "cards-container"
 * elementi topilmaydi va kod ishlamaydi
 */
document.addEventListener("DOMContentLoaded", () => {

    // DOMRenderer yordamida barcha kartalarni sahifaga chiqaramiz
    // 1-argument: HTML dagi container element ID si
    // 2-argument: render qilinadigan FeatureCard obyektlari massivi
    DOMRenderer.renderCards("cards-container", cardsData);

});