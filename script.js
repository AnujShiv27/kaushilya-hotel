// Page Loader
window.addEventListener("load", () => {
  const loader = document.getElementById("pageLoader");
  if (loader) {
    loader.style.opacity = "0";
    setTimeout(() => loader.remove(), 700);
  }
});

// Navbar scroll effect
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
  backToTop.classList.toggle("show", window.scrollY > 500);
  highlightNav();
});

// Active nav link highlight
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");

function highlightNav() {
  const scrollPos = window.scrollY + 120;
  sections.forEach((sec) => {
    const top = sec.offsetTop;
    const h   = sec.offsetHeight;
    const link = document.querySelector(`.nav-link[href="#${sec.id}"]`);
    if (link && scrollPos >= top && scrollPos < top + h) {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    }
  });
}

// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const navLinksEl = document.getElementById("navLinks");
navToggle.addEventListener("click", () => navLinksEl.classList.toggle("open"));
navLinks.forEach((l) => l.addEventListener("click", () => navLinksEl.classList.remove("open")));

// Back to top
const backToTop = document.getElementById("backToTop");
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Scroll-reveal animation
const observer = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) e.target.style.animationPlayState = "running";
  }),
  { threshold: 0.12 }
);
document.querySelectorAll(".animate-up").forEach((el) => {
  el.style.animationPlayState = "paused";
  observer.observe(el);
});

// Gallery lightbox
const lightbox      = document.getElementById("lightbox");
const lightboxImg   = document.getElementById("lightboxImg");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const img = item.querySelector("img");
    if (!img) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.style.display = "flex";
    document.body.style.overflow = "hidden";
  });
});

const closeLightbox = () => {
  lightbox.style.display = "none";
  document.body.style.overflow = "";
};
lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

// Contact form — Formspree + toast
const contactForm = document.getElementById("contactForm");
const toast = document.getElementById("toast");

function showToast(msg) {
  toast.innerHTML = `<i class="fas fa-check-circle"></i> ${msg}`;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 4000);
}

if (contactForm) {
  const action = contactForm.getAttribute("action") || "";
  const isFormspreeConfigured = action && !action.includes("YOUR_FORM_ID");

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector("button[type=submit]");
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;

    if (isFormspreeConfigured) {
      try {
        const res = await fetch(action, {
          method: "POST",
          body: new FormData(contactForm),
          headers: { Accept: "application/json" },
        });
        if (res.ok) {
          showToast("Message sent! We'll contact you shortly.");
          contactForm.reset();
        } else {
          showToast("Something went wrong. Please call us directly.");
        }
      } catch {
        showToast("Network error. Please try calling us.");
      }
    } else {
      // Formspree not configured — fallback to WhatsApp
      const name    = contactForm.querySelector("#name")?.value || "";
      const phone   = contactForm.querySelector("#phone")?.value || "";
      const service = contactForm.querySelector("#service")?.value || "";
      const message = contactForm.querySelector("#message")?.value || "";
      const text = `Hello Kaushilya Hotel!%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Inquiry:* ${service}%0A*Message:* ${message}`;
      window.open(`https://wa.me/919236052765?text=${text}`, "_blank");
      showToast("Opening WhatsApp with your details...");
    }

    btn.innerHTML = orig;
    btn.disabled = false;
  });
}

// Set min date for check-in/check-out to today
const today = new Date().toISOString().split("T")[0];
const checkin  = document.getElementById("checkin");
const checkout = document.getElementById("checkout");
if (checkin)  checkin.setAttribute("min", today);
if (checkout) checkout.setAttribute("min", today);
if (checkin) {
  checkin.addEventListener("change", () => {
    if (checkout) checkout.setAttribute("min", checkin.value);
  });
}

// Lazy load images via IntersectionObserver (browsers that don't support native lazy)
if ("IntersectionObserver" in window) {
  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const img = e.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
        }
        imgObserver.unobserve(img);
      }
    });
  }, { rootMargin: "200px" });

  document.querySelectorAll('img[loading="lazy"]').forEach((img) => imgObserver.observe(img));
}
