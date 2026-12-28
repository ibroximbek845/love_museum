// Replace this with the official Telegram username for customer enquiries.
const TELEGRAM_USERNAME = "YOUR_TELEGRAM_USERNAME";
const form = document.getElementById("orderForm");
const hint = document.getElementById("formHint");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const lines = [
    "LOVE MUSEUM — yangi buyurtma so‘rovi",
    "Ism: " + data.get("from"),
    "Kim uchun: " + data.get("to"),
    "Tarif: " + data.get("package"),
    "Sana: " + (data.get("date") || "Ko‘rsatilmagan"),
    "Aloqa: " + data.get("contact"),
    "Istaklar: " + (data.get("note") || "Yo‘q")
  ];
  const message = encodeURIComponent(lines.join("\n"));
  if (TELEGRAM_USERNAME === "YOUR_TELEGRAM_USERNAME") {
    hint.textContent = "So‘rov tayyorlandi, lekin Telegram manzili hali sozlanmagan. Sayt egasi app.js ichidagi TELEGRAM_USERNAME qiymatini o‘zgartirishi kerak.";
    return;
  }
  window.open("https://t.me/" + TELEGRAM_USERNAME.replace(/^@/, "") + "?text=" + message, "_blank", "noopener,noreferrer");
  hint.textContent = "Telegram ochildi. Xabarni yuborishni tasdiqlang.";
});