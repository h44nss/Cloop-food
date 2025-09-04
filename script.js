// Mobile Navigation
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Product data
const productData = {
  original: {
    title: "Cloop Original",
    image: "https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg",
    description:
      "Varian klasik Cloop yang telah menjadi favorit keluarga Indonesia. Dibuat dengan resep tradisional yang dipadukan dengan teknologi modern untuk menghasilkan cita rasa yang autentik dan bergizi tinggi.",
    price: "Rp 25.000",
    features: [
      "Bahan organik 100% alami",
      "Tanpa pengawet buatan",
      "Kaya protein dan serat",
      "Cocok untuk segala usia",
      "Kemasan praktis dan higienis",
      "Tahan hingga 6 bulan",
    ],
    nutrition: [
      { label: "Kalori", value: "120 kcal" },
      { label: "Protein", value: "8g" },
      { label: "Karbohidrat", value: "15g" },
      { label: "Lemak", value: "3g" },
      { label: "Serat", value: "5g" },
      { label: "Natrium", value: "200mg" },
    ],
  },
  spicy: {
    title: "Cloop Spicy",
    image: "https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg",
    description:
      "Sensasi pedas yang menggugah selera dengan campuran cabai pilihan dan rempah-rempah nusantara. Perfect untuk Anda yang menyukai tantangan rasa pedas namun tetap bergizi.",
    price: "Rp 28.000",
    features: [
      "Level kepedasan sedang",
      "Campuran rempah nusantara",
      "Menggunakan cabai organik",
      "Boost metabolism alami",
      "Antioksidan tinggi",
      "Kemasan kedap udara",
    ],
    nutrition: [
      { label: "Kalori", value: "125 kcal" },
      { label: "Protein", value: "9g" },
      { label: "Karbohidrat", value: "16g" },
      { label: "Lemak", value: "3.5g" },
      { label: "Serat", value: "6g" },
      { label: "Capsaicin", value: "50mg" },
    ],
  },
  sweet: {
    title: "Cloop Sweet",
    image: "https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg",
    description:
      "Varian manis yang dibuat dengan pemanis alami dari buah-buahan pilihan. Cocok sebagai camilan sehat atau dessert yang tidak membuat berat badan naik.",
    price: "Rp 30.000",
    features: [
      "Pemanis alami dari buah",
      "Rendah gula tambahan",
      "Kaya vitamin C",
      "Cocok untuk diet",
      "Rasa manis yang pas",
      "Limited edition",
    ],
    nutrition: [
      { label: "Kalori", value: "100 kcal" },
      { label: "Protein", value: "6g" },
      { label: "Karbohidrat", value: "18g" },
      { label: "Lemak", value: "2g" },
      { label: "Serat", value: "4g" },
      { label: "Vitamin C", value: "25mg" },
    ],
  },
};

// Show product detail modal
function showProductDetail(productKey) {
  const product = productData[productKey];
  if (!product) return;

  const modal = document.getElementById("productModal");
  const modalImage = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalFeatures = document.getElementById("modalFeatures");
  const modalNutrition = document.getElementById("modalNutrition");
  const modalPrice = document.getElementById("modalPrice");

  modalImage.src = product.image;
  modalImage.alt = product.title;
  modalTitle.textContent = product.title;
  modalDescription.textContent = product.description;
  modalPrice.textContent = product.price;

  // Populate features
  modalFeatures.innerHTML = product.features
    .map((feature) => `<li>${feature}</li>`)
    .join("");

  // Populate nutrition
  modalNutrition.innerHTML = product.nutrition
    .map(
      (item) => `
            <div class="nutrition-item">
                <span>${item.label}</span>
                <span>${item.value}</span>
            </div>
        `
    )
    .join("");

  modal.style.display = "block";
  document.body.style.overflow = "hidden";
}

// Close modal
function closeModal() {
  const modal = document.getElementById("productModal");
  modal.style.display = "none";
  document.body.style.overflow = "auto";
}

// Modal event listeners
document.querySelector(".modal-close").addEventListener("click", closeModal);

document.getElementById("productModal").addEventListener("click", function (e) {
  if (e.target === this) {
    closeModal();
  }
});

// Close modal with Escape key
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closeModal();
  }
});

// Scroll to order section from modal
function scrollToOrder() {
  closeModal();
  document.getElementById("order").scrollIntoView({
    behavior: "smooth",
  });
}

// Order form functionality
const orderForm = document.getElementById("orderForm");
const productSelect = document.getElementById("productSelect");
const quantityInput = document.getElementById("quantity");
const subtotalElement = document.getElementById("subtotal");
const totalElement = document.getElementById("total");

function calculateTotal() {
  const selectedOption = productSelect.options[productSelect.selectedIndex];
  const price = selectedOption.dataset.price || 0;
  const quantity = parseInt(quantityInput.value) || 0;
  const shipping = 15000;

  const subtotal = price * quantity;
  const total = subtotal + shipping;

  subtotalElement.textContent = `Rp ${subtotal.toLocaleString("id-ID")}`;
  totalElement.textContent = `Rp ${total.toLocaleString("id-ID")}`;
}

productSelect.addEventListener("change", calculateTotal);
quantityInput.addEventListener("input", calculateTotal);

// Order form submission
orderForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const selectedOption = productSelect.options[productSelect.selectedIndex];
  const productName = selectedOption.textContent;
  const quantity = quantityInput.value;
  const customerName = document.getElementById("customerName").value;
  const customerPhone = document.getElementById("customerPhone").value;
  const customerAddress = document.getElementById("customerAddress").value;
  const total = totalElement.textContent;

  // Create WhatsApp message
  const message = `Halo! Saya ingin memesan Cloop:

📦 *Detail Pesanan:*
• Produk: ${productName}
• Jumlah: ${quantity} pcs
• Total: ${total}

👤 *Data Pembeli:*
• Nama: ${customerName}
• No. HP: ${customerPhone}
• Alamat: ${customerAddress}

Terima kasih!`;

  // Encode message for WhatsApp URL
  const encodedMessage = encodeURIComponent(message);
  const whatsappNumber = "62895321845081"; // Replace with actual number
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

  // Open WhatsApp
  window.open(whatsappURL, "_blank");

  // Show confirmation
  alert(
    "Pesanan Anda akan dikirim ke WhatsApp. Silakan lanjutkan pembayaran dengan admin kami."
  );

  // Reset form
  orderForm.reset();
  calculateTotal();
});

// Navbar background on scroll
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 100) {
    navbar.style.backgroundColor = "rgba(255, 255, 255, 0.98)";
  } else {
    navbar.style.backgroundColor = "rgba(255, 255, 255, 0.95)";
  }
});

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe elements for animation
document.addEventListener("DOMContentLoaded", function () {
  const animateElements = document.querySelectorAll(
    ".product-card, .testimonial-card, .feature-item"
  );

  animateElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });
});
