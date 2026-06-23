document.addEventListener("DOMContentLoaded", function () {
    const tabTugmalari = document.querySelectorAll(".tab-element");
    const tarkibBloklari = document.querySelectorAll(".tarkib-blok");

    tabTugmalari.forEach(tugma => {
        tugma.addEventListener("click", () => {
            tabTugmalari.forEach(t => t.classList.remove("faol"));
            tarkibBloklari.forEach(b => b.classList.remove("faol"));


            tugma.classList.add("faol");

            const maqsadTabId = tugma.getAttribute("data-tab");
            document.getElementById(maqsadTabId).classList.add("faol");
        });
    });

    const kamaytirishBtn = document.getElementById("kamaytirish-btn");
    const kopaytirishBtn = document.getElementById("ko'paytirish-btn");
    const mehmonSonMatni = document.getElementById("mehmon-soni");
    const biletSonMatni = document.getElementById("bilet-mehmon-soni");

    let joriySon = 1; 
    
    kopaytirishBtn.addEventListener("click", () => {
        joriySon++;
        yangilaEkranni();
    });

    kamaytirishBtn.addEventListener("click", () => {
        if (joriySon > 1) { 
            joriySon--;
            yangilaEkranni();
        }
    });

    function yangilaEkranni() {
        mehmonSonMatni.innerText = joriySon;
        biletSonMatni.innerText = joriySon;
    }
});