const heroPreview = document.querySelector(".hero-media");
const heroVideo = document.querySelector(".hero-video");
const heroCaption = document.querySelector("#hero-caption");

heroPreview.addEventListener("click", (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  event.preventDefault();
  heroPreview.hidden = true;
  heroVideo.hidden = false;
  heroCaption.textContent = "Observed history and generated future";
  heroVideo.play().catch(() => {
    heroCaption.textContent = "Press play to watch the rollout";
  });
  heroVideo.focus({ preventScroll: true });
});

const videos = document.querySelectorAll("video");
for (const video of videos) {
  video.addEventListener("play", () => {
    for (const otherVideo of videos) {
      if (otherVideo !== video) otherVideo.pause();
    }
  });
}

const copyButton = document.querySelector("#copy-citation");
const citation = document.querySelector("#bibtex");
const copyStatus = document.querySelector("#copy-status");

copyButton.hidden = false;
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(citation.textContent);
    copyButton.textContent = "Copied";
    copyStatus.textContent = "BibTeX copied to clipboard.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(citation);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    copyButton.textContent = "BibTeX selected";
    copyStatus.textContent = "BibTeX selected. Use the copy shortcut to copy it.";
  }
});
