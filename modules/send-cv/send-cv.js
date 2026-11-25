const dialog = document.querySelector("#send-cv");
const openButton = document.querySelector("[data-open-send-cv]");
const closeButton = dialog.querySelector("[data-close-send-cv]");
const form = dialog.querySelector("form");
const fileInput = form.elements.namedItem("cv");
const attachmentLabel = form.querySelector("[data-file-label]");
const status = form.querySelector("[role='status']");

openButton.addEventListener("click", () => dialog.showModal());
closeButton.addEventListener("click", () => dialog.close());

fileInput.addEventListener("change", () => {
  attachmentLabel.textContent = fileInput.files[0]?.name ?? "Attach your CV*";
});

form.addEventListener("input", () => {
  status.textContent = "";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent = "Demo form. Your CV has not been sent.";
});
