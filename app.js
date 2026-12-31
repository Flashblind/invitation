const intro = document.querySelector("#intro");
const invitation = document.querySelector("#invitation");
const openButton = document.querySelector("#open-invitation");
const photoDialog = document.querySelector("#photo-lightbox");
const photoButton = document.querySelector("#open-photo");
const lightboxImage = photoDialog.querySelector("img");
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

photoButton.addEventListener("click", event => {
  photoDialog.showModal();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  setPhotoTilt(lightboxImage, event.clientX, event.clientY);
  window.setTimeout(() => resetPhotoTilt(lightboxImage), 320);
});
closePhotoButton.addEventListener("click", () => photoDialog.close());
photoDialog.addEventListener("click", event => {
  if (event.target === photoDialog) photoDialog.close();
});

let lastTouchSnowAt = 0;
function createTouchSnow(clientX, clientY) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const now = performance.now();
  if (now - lastTouchSnowAt < 32) return;
  lastTouchSnowAt = now;

  const flakeCount = 2 + Math.floor(Math.random() * 2);
  for (let index = 0; index < flakeCount; index += 1) {
    const flake = document.createElement("span");
    flake.className = "touch-snowflake";
    flake.textContent = Math.random() > 0.8 ? "✧" : "❄";
    flake.style.left = `${clientX + (Math.random() - 0.5) * 18}px`;
    flake.style.top = `${clientY + (Math.random() - 0.5) * 18}px`;
    flake.style.setProperty("--flake-size", `${10 + Math.random() * 10}px`);
    flake.style.setProperty("--flake-drift", `${Math.round((Math.random() - 0.5) * 68)}px`);
    flake.style.setProperty("--flake-drop", `${52 + Math.round(Math.random() * 64)}px`);
    flake.style.setProperty("--flake-spin", `${Math.round((Math.random() - 0.5) * 260)}deg`);
    flake.addEventListener("animationend", () => flake.remove(), { once: true });
    touchSnowLayer.append(flake);
  }
}

document.addEventListener("pointermove", event => {
  if (event.pointerType === "touch") createTouchSnow(event.clientX, event.clientY);
}, { passive: true });
document.addEventListener("touchmove", event => {
  const touch = event.touches?.[0] ?? event.changedTouches?.[0];
  if (touch) createTouchSnow(touch.clientX, touch.clientY);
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

function setPhotoTilt(target, clientX, clientY) {
  const bounds = target.getBoundingClientRect();
  const x = (clientX - bounds.left) / bounds.width - 0.5;
  const y = (clientY - bounds.top) / bounds.height - 0.5;
  target.style.setProperty("--tilt-x", `${-y * 14}deg`);
  target.style.setProperty("--tilt-y", `${x * 16}deg`);
  if (target === photoButton) {
    target.style.setProperty("--shine-x", `${x * 180}px`);
    target.style.setProperty("--shine-y", `${y * 180}px`);
  }
}

function resetPhotoTilt(target) {
  target.style.setProperty("--tilt-x", "0deg");
  target.style.setProperty("--tilt-y", "0deg");
  if (target === photoButton) {
    target.style.setProperty("--shine-x", "0px");
    target.style.setProperty("--shine-y", "0px");
  }
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (const target of [photoButton, lightboxImage]) {
    target.addEventListener("pointerdown", event => {
      if (event.pointerType === "touch" || event.pointerType === "pen") {
        setPhotoTilt(target, event.clientX, event.clientY);
      }
    }, { passive: true });
    target.addEventListener("pointermove", event => {
      if (event.pointerType === "mouse" || event.pointerType === "touch" || event.pointerType === "pen") {
        setPhotoTilt(target, event.clientX, event.clientY);
      }
    }, { passive: true });
    target.addEventListener("pointerleave", () => resetPhotoTilt(target));
    target.addEventListener("touchmove", event => {
      const touch = event.touches?.[0] ?? event.changedTouches?.[0];
      if (touch) setPhotoTilt(target, touch.clientX, touch.clientY);
    }, { passive: true });
    target.addEventListener("touchend", () => window.setTimeout(() => resetPhotoTilt(target), 220), { passive: true });
    target.addEventListener("touchcancel", () => resetPhotoTilt(target), { passive: true });
  }
}
