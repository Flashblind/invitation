const intro = document.querySelector("#intro");
const invitation = document.querySelector("#invitation");
const openButton = document.querySelector("#open-invitation");
const photoDialog = document.querySelector("#photo-lightbox");
const photoButton = document.querySelector("#open-photo");
const closePhotoButton = document.querySelector("#close-photo");
const rsvpButton = document.querySelector(".rsvp");
const contact = document.querySelector("#contact");
const touchSnowLayer = document.createElement("div");
touchSnowLayer.className = "touch-snow-layer";
touchSnowLayer.setAttribute("aria-hidden", "true");
document.body.append(touchSnowLayer);

document.body.classList.add("locked");

openButton.addEventListener("click", () => {
  if (intro.classList.contains("is-opening")) return;

  intro.classList.add("is-opening");
  invitation.classList.add("is-open");
  invitation.setAttribute("aria-hidden", "false");
  document.body.classList.remove("locked");

  window.setTimeout(() => {
    intro.hidden = true;
    invitation.querySelector(".hero-title").focus?.({ preventScroll: true });
  }, 900);
});

photoButton.addEventListener("click", () => photoDialog.showModal());
closePhotoButton.addEventListener("click", () => photoDialog.close());
photoDialog.addEventListener("click", event => {
  if (event.target === photoDialog) photoDialog.close();
});

let lastTouchSnowAt = 0;
document.addEventListener("pointermove", event => {
  if (event.pointerType !== "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const now = performance.now();
  if (now - lastTouchSnowAt < 48) return;
  lastTouchSnowAt = now;

  const flake = document.createElement("span");
  flake.className = "touch-snowflake";
  flake.textContent = "❄";
  flake.style.left = `${event.clientX}px`;
  flake.style.top = `${event.clientY}px`;
  flake.style.setProperty("--flake-size", `${8 + Math.random() * 8}px`);
  flake.style.setProperty("--flake-drift", `${Math.round((Math.random() - 0.5) * 54)}px`);
  flake.style.setProperty("--flake-drop", `${34 + Math.round(Math.random() * 44)}px`);
  flake.style.setProperty("--flake-spin", `${Math.round((Math.random() - 0.5) * 180)}deg`);
  flake.addEventListener("animationend", () => flake.remove(), { once: true });
  touchSnowLayer.append(flake);
}, { passive: true });

rsvpButton.addEventListener("click", event => {
  event.preventDefault();
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  contact.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
  contact.classList.remove("is-highlighted");
  void contact.offsetWidth;
  contact.classList.add("is-highlighted");
  window.setTimeout(() => contact.classList.remove("is-highlighted"), 1500);
});

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  photoButton.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse") return;

    const bounds = photoButton.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    photoButton.style.setProperty("--tilt-x", `${-y * 14}deg`);
    photoButton.style.setProperty("--tilt-y", `${x * 16}deg`);
    photoButton.style.setProperty("--shine-x", `${x * 180}px`);
    photoButton.style.setProperty("--shine-y", `${y * 180}px`);
  });

  photoButton.addEventListener("pointerleave", () => {
    photoButton.style.setProperty("--tilt-x", "0deg");
    photoButton.style.setProperty("--tilt-y", "0deg");
    photoButton.style.setProperty("--shine-x", "0px");
    photoButton.style.setProperty("--shine-y", "0px");
  });
}
