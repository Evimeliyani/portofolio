// ====== Config (isi link social kamu di sini) ======
const CONTACT = {
  waNumberIntl: "6285224884686",
  linkedin: "https://www.linkedin.com/in/evi-meliyani/",
  instagram: "https://www.instagram.com/evimlyni_?igsh=MXM3dTl5b3YxZWVlbg%3D%3D&utm_source=qr/",
  tiktok: "https://www.tiktok.com/@eunvio_c?_r=1&_t=ZS-94DUDaRqAs5/",
};

// ====== Navbar mobile ======
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle?.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

navLinks?.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => navLinks.classList.remove("show"));
});

// ====== Year footer ======
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ====== WhatsApp links ======
const waUrl = `https://wa.me/${CONTACT.waNumberIntl}`;
const waQuick = document.getElementById("waQuick");
const waLink = document.getElementById("waLink");
if (waQuick) waQuick.href = waUrl;
if (waLink) waLink.href = waUrl;

// ====== Social links ======
const linkedinLink = document.getElementById("linkedinLink");
const igLink = document.getElementById("igLink");
const tiktokLink = document.getElementById("tiktokLink");

if (linkedinLink) linkedinLink.href = CONTACT.linkedin;
if (igLink) igLink.href = CONTACT.instagram;
if (tiktokLink) tiktokLink.href = CONTACT.tiktok;

// ====== Modal (CV + certificates + project images) ======
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalClose = document.getElementById("modalClose");
const modalBackdrop = document.getElementById("modalBackdrop");

function openModal(imgSrc, altText = "Preview") {
  if (!modal || !modalImg) return;
  modalImg.src = imgSrc;
  modalImg.alt = altText;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  if (!modal || !modalImg) return;
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  modalImg.src = "";
  document.body.style.overflow = "";
}

modalClose?.addEventListener("click", closeModal);
modalBackdrop?.addEventListener("click", closeModal);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal?.classList.contains("show")) closeModal();
});

// ====== Open CV preview (as image) ======
document.getElementById("openCvBtn")?.addEventListener("click", () => {
  openModal("assets/cv.jpg", "CV Evi Meliyani");
});

document.getElementById("openCvBtn2")?.addEventListener("click", () => {
  openModal("assets/cv.jpg", "CV Evi Meliyani");
});

// ====== Certificates gallery click ======
document.querySelectorAll(".gallery-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    const img = btn.getAttribute("data-img");
    if (!img) return;
    openModal(img, "Sertifikat");
  });
});

// ✅ ====== Project images click (INI TAMBAHANNYA) ======
// Pastikan tombol gambar proyek di HTML pakai class="thumb" dan punya data-img="..."
document.querySelectorAll(".thumb").forEach((btn) => {
  btn.addEventListener("click", () => {
    const img = btn.getAttribute("data-img");
    const alt = btn.querySelector("img")?.alt || "Bukti Proyek";
    if (!img) return;
    openModal(img, alt);
  });
});