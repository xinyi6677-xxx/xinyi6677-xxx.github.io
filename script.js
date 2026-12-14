// Keep the navigation compact once the page starts moving.
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 30);
});

// Mobile navigation.
const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector("nav");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("open");
    document.body.classList.remove("menu-open");
  });
});

// Gently reveal content as it enters the viewport.
const revealItems = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const workEntries = document.querySelectorAll(".work-entry");
workEntries.forEach((entry) => { entry.tabIndex = 0; });
document.addEventListener("pointerup", (event) => {
  if (event.pointerType === "mouse") return;
  const selected = event.target.closest(".work-entry");
  workEntries.forEach((entry) => {
    entry.classList.toggle("is-enlarged", entry === selected && !entry.classList.contains("is-enlarged"));
  });
});

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("visible"));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
}
