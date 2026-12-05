export function setupPhotoLoading(images) {
  if (!("IntersectionObserver" in window)) {
    images.forEach(watchPhoto);
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      watchPhoto(target);
    }
  }, { rootMargin: "160px" });
  images.forEach((image) => { if (!image.complete) observer.observe(image); });
}

// Only decorate images that are still loading. Cached photographs paint immediately.
export function watchPhoto(image) {
  if (image.complete) return;
  const picture = image.parentElement;
  picture.classList.add("photo-mat");
  picture.setAttribute("aria-busy", "true");
  function finish() {
    image.removeEventListener("load", finish);
    image.removeEventListener("error", finish);
    picture.removeAttribute("aria-busy");
    // Restore the native image description immediately on failure.
    if (!image.naturalWidth) picture.classList.remove("photo-mat");
  }
  image.addEventListener("load", finish);
  image.addEventListener("error", finish);
}
