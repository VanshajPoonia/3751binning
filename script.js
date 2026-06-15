const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const featureImage = document.querySelector(".feature-image");
const brandImage = document.querySelector(".brand img");
const attemptedSources = new WeakMap();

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
  const sources = brandImage.dataset.srcCandidates
    ?.split(",")
    .map((source) => source.trim())
    .filter(Boolean) ?? [];

  attemptedSources.set(brandImage, 0);

  brandImage.addEventListener("error", () => {
    const nextIndex = (attemptedSources.get(brandImage) ?? 0) + 1;
    attemptedSources.set(brandImage, nextIndex);

    if (sources[nextIndex]) {
      brandImage.src = sources[nextIndex];
    }
  });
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
