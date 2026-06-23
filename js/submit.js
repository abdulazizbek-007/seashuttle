const form = document.querySelector("form");
const telegramTokenBot = "8945101350:AAGi91EM2n40o9rKka3aR1-2JMiQqy4NNSM";
const chatId = "1115367520";

form.addEventListener("submit", event => {
    event.preventDefault(); 

    const formData = new FormData(form);
    
    // HTML-dagi kichik harfli name="name", name="phone" larga moslab olyapmiz
    const ismi = formData.get("name") || "Kiritilmadi";
    const telefoni = formData.get("phone") || "Kiritilmadi";
    const emaili = formData.get("email") || "Kiritilmadi";
    const xabari = formData.get("message") || "Kiritilmadi";

    // Telegram matni
    let xabarMatni = `🚀 Yangi xabar keldi:\n\n`;
    xabarMatni += `👤 Ismi: ${ismi}\n`;
    xabarMatni += `📞 Telefon: ${telefoni}\n`;
    xabarMatni += `📧 Email: ${emaili}\n`;
    xabarMatni += `💬 Xabar: ${xabari}\n`;

    const telegramPayload = {
        chat_id: chatId,
        text: xabarMatni
    };

    fetch(`https://api.telegram.org/bot${telegramTokenBot}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(telegramPayload)
    })
    .then(response => {
        if(response.ok) {
            alert("Ma'lumotlar muvaffaqiyatli yuborildi!");
            form.reset(); 
        } else {
            alert("Xatolik yuz berdi. Botni tekshiring.");
        }
    })
    .catch(error => {
        console.error("Xatolik:", error);
    });
});