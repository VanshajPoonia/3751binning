const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const featureImage = document.querySelector(".feature-image");
const brandImage = document.querySelector(".brand img");

function markLoaded(image) {
  if (image.complete && image.naturalWidth > 0) {
    image.dataset.loaded = "true";
    image.closest(".feature-stage")?.classList.add("has-image");
  } else {
    image.addEventListener("load", () => {
      image.dataset.loaded = "true";
      image.closest(".feature-stage")?.classList.add("has-image");
    }, { once: true });
  }
}

if (brandImage) {
  brandImage.addEventListener("error", () => {
    const fallback = brandImage.dataset.fallback;
    if (fallback && brandImage.src !== fallback) {
      brandImage.src = fallback;
    }
  }, { once: true });
}

if (featureImage) {
  markLoaded(featureImage);
}

if (header && menuToggle) {
  menuToggle.addEventListener("click", () => {
    const isOpen = header.dataset.open === "true";
    header.dataset.open = String(!isOpen);
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  });
}
