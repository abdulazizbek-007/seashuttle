/**
 * DOMContentLoaded - sahifa to'liq yuklanganidan keyin barcha kod ishga tushadi
 * Bu event sahifadagi elementlar tayyor bo'lishini kafolatlaydi
 */
 document.addEventListener("DOMContentLoaded", function () {

    // =============================================
    // TAB TIZIMI - Faol tabni boshqarish
    // =============================================

    // ".tab-element" klassiga ega barcha tab tugmalarini tanlaymiz
    const tabTugmalari = document.querySelectorAll(".tab-element");

    // ".tarkib-blok" klassiga ega barcha tarkib bloklarini tanlaymiz
    const tarkibBloklari = document.querySelectorAll(".tarkib-blok");

    // Har bir tab tugmasiga click hodisasi qo'shamiz
    tabTugmalari.forEach(tugma => {
        tugma.addEventListener("click", () => {

            // Avval barcha tab tugmalaridan "faol" klassini olib tashlaymiz
            // (oldingi faol tab o'chadi)
            tabTugmalari.forEach(t => t.classList.remove("faol"));

            // Barcha tarkib bloklaridan ham "faol" klassini olib tashlaymiz
            // (oldingi ko'rinayotgan tarkib yashirinadi)
            tarkibBloklari.forEach(b => b.classList.remove("faol"));

            // Bosilgan tugmaga "faol" klassini qo'shamiz
            // (shu tab tugmasi aktiv ko'rinadi)
            tugma.classList.add("faol");

            // Bosilgan tugmaning "data-tab" atributidan
            // qaysi tarkib blokini ochish kerakligini bilib olamiz
            // Masalan: <button data-tab="reys-blok"> bo'lsa → "reys-blok" qaytadi
            const maqsadTabId = tugma.getAttribute("data-tab");

            // Shu ID li tarkib blokiga "faol" klassini qo'shamiz
            // (tegishli tarkib ko'rinadi)
            document.getElementById(maqsadTabId).classList.add("faol");
        });
    });


    // =============================================
    // MEHMON SONI - Ko'paytirish va kamaytirish
    // =============================================

    // Kamaytirish tugmasini tanlaymiz (-)
    const kamaytirishBtn = document.getElementById("kamaytirish-btn");

    // Ko'paytirish tugmasini tanlaymiz (+)
    const kopaytirishBtn = document.getElementById("kopaytirish-btn");
    // Mehmon sonini ko'rsatuvchi matn elementini tanlaymiz (asosiy)
    const mehmonSonMatni = document.getElementById("mehmon-soni");

    // Bilet bo'limidagi mehmon sonini ko'rsatuvchi matn elementini tanlaymiz
    const biletSonMatni = document.getElementById("bilet-mehmon-soni");

    // Joriy mehmon sonini saqlovchi o'zgaruvchi, boshlang'ich qiymat 1
    let joriySon = 1;

    // Ko'paytirish tugmasi bosilganda
    kopaytirishBtn.addEventListener("click", () => {
        joriySon++;             // Mehmon sonini 1 ga oshiramiz
        yangilaEkranni();       // Ekrandagi sonlarni yangilaymiz
    });

    // Kamaytirish tugmasi bosilganda
    kamaytirishBtn.addEventListener("click", () => {

        // Mehmon soni 1 dan katta bo'lsagina kamaytiramiz
        // (0 yoki manfiy songa tushib ketmaslik uchun)
        if (joriySon > 1) {
            joriySon--;         // Mehmon sonini 1 ga kamaytiramiz
            yangilaEkranni();   // Ekrandagi sonlarni yangilaymiz
        }
    });

    /**
     * yangilaEkranni() - Joriy mehmon sonini ekrandagi
     * ikkala elementda ham yangilaydi
     * Bu funksiya kod takrorlanishini oldini oladi (DRY prinsipi)
     */
    function yangilaEkranni() {
        mehmonSonMatni.innerText = joriySon;   // Asosiy soni yangilaymiz
        biletSonMatni.innerText = joriySon;    // Bilet bo'limidagi sonni yangilaymiz
    }

});