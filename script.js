const starButton = document.querySelector("#star-button");
const starNote = document.querySelector("#star-note");

starButton.addEventListener("click", () => {
  const isOpen = starButton.getAttribute("aria-expanded") === "true";

  starButton.setAttribute("aria-expanded", String(!isOpen));
  starNote.hidden = isOpen;
});

starButton.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse") return;

  const bounds = starButton.getBoundingClientRect();
  const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
  const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;

  starButton.style.setProperty("--tilt-x", `${vertical * -28}deg`);
  starButton.style.setProperty("--tilt-y", `${horizontal * 28}deg`);
});

starButton.addEventListener("pointerleave", () => {
  starButton.style.removeProperty("--tilt-x");
  starButton.style.removeProperty("--tilt-y");
});