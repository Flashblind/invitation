const intro = document.querySelector("#intro");
const invitation = document.querySelector("#invitation");
const openButton = document.querySelector("#open-invitation");
const photoDialog = document.querySelector("#photo-lightbox");
const photoButton = document.querySelector("#open-photo");
const closePhotoButton = document.querySelector("#close-photo");
const rsvpButton = document.querySelector(".rsvp");
const contact = document.querySelector("#contact");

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
