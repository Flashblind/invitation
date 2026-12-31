const intro = document.querySelector("#intro");
const invitation = document.querySelector("#invitation");
const openButton = document.querySelector("#open-invitation");
const photoDialog = document.querySelector("#photo-lightbox");
const photoButton = document.querySelector("#open-photo");
const closePhotoButton = document.querySelector("#close-photo");
const rsvpButton = document.querySelector(".rsvp");
const contact = document.querySelector("#contact");
const lightboxImage = photoDialog.querySelector("img");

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

let orientationListening = false;
let orientationBaseline = null;

function updateDeviceTilt(event) {
  if (event.beta == null || event.gamma == null) return;
  if (!orientationBaseline) orientationBaseline = { beta: event.beta, gamma: event.gamma };

  const betaDelta = event.beta - orientationBaseline.beta;
  const gammaDelta = event.gamma - orientationBaseline.gamma;
  const tiltX = Math.max(-8, Math.min(8, -betaDelta * 0.45));
  const tiltY = Math.max(-10, Math.min(10, gammaDelta * 0.45));

  for (const target of [photoButton, lightboxImage]) {
    target.style.setProperty("--tilt-x", `${tiltX}deg`);
    target.style.setProperty("--tilt-y", `${tiltY}deg`);
  }
}

async function enableDeviceTilt() {
  if (orientationListening || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const orientationApi = window.DeviceOrientationEvent;
  if (!orientationApi) return;

  try {
    if (typeof orientationApi.requestPermission === "function") {
      const permission = await orientationApi.requestPermission();
      if (permission !== "granted") return;
    }
    window.addEventListener("deviceorientation", updateDeviceTilt, { passive: true });
    orientationListening = true;
  } catch {
    // The photo still opens normally if sensor access is unavailable.
  }
}

photoButton.addEventListener("click", () => {
  for (const target of [photoButton, lightboxImage]) {
    target.classList.remove("tap-tilt");
    void target.offsetWidth;
    target.classList.add("tap-tilt");
    window.setTimeout(() => target.classList.remove("tap-tilt"), 750);
  }
  enableDeviceTilt();
  photoDialog.showModal();
});
closePhotoButton.addEventListener("click", () => photoDialog.close());
photoDialog.addEventListener("click", event => {
  if (event.target === photoDialog) photoDialog.close();
});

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
