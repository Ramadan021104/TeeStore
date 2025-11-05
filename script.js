// Data produk
const products = [
  {
    id: 1,
    title: "Classic Black angel",
    price: "Rp120.000",
    img: "Produk 1.jpg",
    desc: "premium berwarna hitam elegan dengan sentuhan desain malaikat modern yang melambangkan kekuatan dan ketenangan dalam satu gaya. Dibuat dari bahan katun combed 30s berkualitas tinggi, kaos ini memberikan rasa lembut, adem, dan ringan di kulit — cocok untuk aktivitas santai, nongkrong, atau tampil stylish di jalanan.",
  },
  {
    id: 2,
    title: "Love Showoff Angel",
    price: "Rp135.000",
    img: "Produk 2.jpg",
    desc: "menghadirkan nuansa streetwear elegan dengan sentuhan artistik yang berani. Desain malaikat di bagian belakang menggambarkan perpaduan antara cinta dan kekuatan, sementara tulisan “LOVE” di bagian depan memberikan kesan minimalis namun penuh makna. Cocok buat kamu yang ingin tampil percaya diri dan stylish dalam setiap momen.",
  },
  {
    id: 3,
    title: "Don’t Give Up Afterdark",
    price: "Rp150.000",
    img: "Produk 3.jpg",
    desc: "Desain bagian depan menampilkan teks sederhana “DON’T GIVE UP AFTERDARK” sebagai simbol semangat pantang menyerah, sementara bagian belakang menghadirkan potret patung klasik bergaya modern dengan sentuhan artistik berwarna ungu dan oranye yang tegas. Kaos ini cocok untuk kamu yang percaya bahwa perubahan besar dimulai dari mimpi dan ketekunan.",
  },
];

// Tampilkan modal
function showModal(id) {
  const modal = document.getElementById("modal");
  const product = products.find((p) => p.id === id);

  document.getElementById("modal-img").src = product.img;
  document.getElementById("modal-title").textContent = product.title;
  document.getElementById("modal-price").textContent = product.price;
  document.getElementById("modal-desc").textContent = product.desc;

  modal.style.display = "flex";
}

// Tutup modal
function closeModal() {
  document.getElementById("modal").style.display = "none";
}

// Tutup modal jika klik di luar kotak
window.onclick = function (e) {
  const modal = document.getElementById("modal");
  if (e.target === modal) {
    modal.style.display = "none";
  }
};

// Alert sederhana untuk tombol keranjang
document.querySelectorAll(".produk-card button").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation(); // supaya tidak buka modal saat klik tombol
    alert("Produk ditambahkan ke keranjang!");
  });
});
