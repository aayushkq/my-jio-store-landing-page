/**
 * Hydrates page content from STORE_CONFIG (config.js).
 * Ensures every link opens safely in a new tab and keeps the page
 * easy to update without touching HTML markup.
 */
(function () {
  if (typeof STORE_CONFIG === "undefined") {
    return;
  }

  const cfg = STORE_CONFIG;

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && typeof value === "string") {
      el.textContent = value;
    }
  }

  function setLink(id, url) {
    const el = document.getElementById(id);
    if (el && typeof url === "string" && url.trim() !== "") {
      el.href = url.trim();
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    }
  }

  // Document title
  if (cfg.storeName && cfg.location) {
    document.title = `${cfg.storeName} – ${cfg.location}`;
  }

  // Header & Store Introduction
  setText("jio-badge", cfg.badgeText);
  setText("store-title", cfg.storeName);
  setText("store-location", cfg.location);
  setText("intro-title", cfg.storeName);
  setText("intro-location", cfg.location);
  setText("intro-welcome", cfg.welcomeText);

  const storefrontImg = document.getElementById("storefront-img");
  if (storefrontImg && cfg.storefrontImage) {
    storefrontImg.src = cfg.storefrontImage;
  }

  // Section 1: Google Review
  if (cfg.googleReview) {
    setText("review-heading", cfg.googleReview.heading);
    setText("review-description", cfg.googleReview.description);
    setText("review-card-title", cfg.googleReview.cardTitle);
    setText("btn-review-label", cfg.googleReview.buttonText);
    setLink("btn-review", cfg.googleReview.url);
  }

  // Section 2: Social Media
  if (cfg.socialSection) {
    setText("social-heading", cfg.socialSection.heading);
    setText("social-subtitle", cfg.socialSection.subtitle);

    const cards = cfg.socialSection.cards || {};
    ["instagram", "facebook", "youtube"].forEach((key) => {
      const data = cards[key];
      if (!data) return;
      setText(`title-${key}`, data.title);
      setText(`desc-${key}`, data.description);
      setText(`btn-${key}-label`, data.buttonText);
      setLink(`btn-${key}`, data.url);
    });
  }

  // Footer
  if (cfg.footer) {
    setText("footer-brand", cfg.footer.storeName);
    setText("footer-location", cfg.footer.location);
    setText("footer-note", cfg.footer.message);
  }
})();
