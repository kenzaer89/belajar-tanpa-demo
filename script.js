const pesanMotivasi = [
  "🌿 Damai itu indah, belajar jadi mudah.",
  "🤝 Dengan dialog, kita temukan solusi.",
  "📘 Tanpa demo, ilmu lebih bermakna.",
  "🌞 Hidup damai, masa depan cerah.",
  "🕊️ Aspirasi bijak lahir dari komunikasi.",
  "💡 Belajar damai, prestasi pun tercapai."
];

function tampilkanPesan() {
  const randomIndex = Math.floor(Math.random() * pesanMotivasi.length);
  const motivasiEl = document.getElementById("motivasi");

  motivasiEl.style.opacity = 0; // fade out
  setTimeout(() => {
    motivasiEl.innerText = pesanMotivasi[randomIndex];
    motivasiEl.style.opacity = 1; // fade in
  }, 300);
}
