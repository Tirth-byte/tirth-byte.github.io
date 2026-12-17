const lightbox = document.querySelector(".image-lightbox");

if (typeof lightbox?.showModal === "function") {
  const back = lightbox.querySelector(".image-lightbox-back");
  const image = document.createElement("img");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let opener;
  let scrollPosition;

  lightbox.append(image);

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-lightbox]");
    if (!link || lightbox.open || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    opener = link;
    scrollPosition = { left: window.scrollX, top: window.scrollY, behavior: "instant" };
    image.alt = link.querySelector("img")?.alt ?? "";
    image.src = (reducedMotion.matches && link.dataset.lightboxStill) || link.href;
    lightbox.showModal();
    document.documentElement.classList.add("image-lightbox-open");
    event.preventDefault();
  });

  back.addEventListener("click", () => lightbox.close());

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });

  lightbox.addEventListener("close", () => {
    document.documentElement.classList.remove("image-lightbox-open");
    image.removeAttribute("src");
    opener?.focus({ preventScroll: true });
    if (scrollPosition) window.scrollTo(scrollPosition);
  });
}
