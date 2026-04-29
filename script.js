// Animation للـ Navbar عند التحميل
window.addEventListener("load", () => {
  document.querySelector("nav").classList.add("loaded");
});

// رسالة عند إضافة منتج للسلة
const buttons = document.querySelectorAll(".product button");
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    alert("تم إضافة المنتج إلى السلة ✅");
  });
});

// نموذج التواصل
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("تم إرسال رسالتك بنجاح ✅");
    form.reset();
  });
}

// مثال للتفاعل مع زر "إتمام عملية الشراء" في صفحة السلة
const checkoutBtn = document.querySelector(".cart button");
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    alert("جارٍ إتمام عملية الشراء 🛒");
  });
}
