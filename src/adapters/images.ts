import {imageUrl, originalImageUrl} from "./image-url";
import {workPreview} from "./work-thumbnail";

// Install before the restored renderer creates its first image, avoiding an
// original-size request followed by a second thumbnail request.
export function installSizedImages() {
  const attribute = Element.prototype.setAttribute;
  const descriptor = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "src")!;
  // Waterfall layout remounts images as their dimensions become available.
  const previews = new Map<string, Promise<string>>();
  window.addEventListener("hashchange", () => previews.clear());
  document.addEventListener("load", event => {
    const image = event.target;
    if (image instanceof HTMLImageElement && image.dataset.workPending !== undefined)
      delete image.dataset.workPending;
  }, true);
  // COS rejects oversized originals even for a 150px resize. Retry only the marked work images.
  document.addEventListener("error", async event => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || image.dataset.workPending === undefined) return;
    const failed = image.src;
    const fallback = await workPreview(failed, previews);
    if (fallback && image.isConnected && image.src === failed) descriptor.set!.call(image, fallback);
  }, true);
  function source(image: HTMLImageElement, value: string) {
    if (image.hasAttribute("data-onefolio-original"))
      return image.dataset.onefolioOriginal === "prepared" ? value : originalImageUrl(value);
    // Hide before assigning src so even a cached error cannot paint a broken image.
    if ((document.body.dataset.page === "work-editor" || image.dataset.workCover !== undefined) &&
        value.startsWith("https://media.one-folio.cloud/yingji/published/"))
      image.dataset.workPending = "";
    const inlineWidth = image.style.width.endsWith("px") ? Number.parseFloat(image.style.width) : 0;
    const width = Number(image.getAttribute("width")) || inlineWidth ||
      (/avatar|logo|icon/i.test(image.className) ? 100 : 600);
    const pixels = Math.min(1600, Math.ceil(width * Math.min(window.devicePixelRatio || 1, 2)));
    // Honor dimensions already selected by a specific screen.
    return /[?&](?:imageView2|imageMogr2)(?:\/|%2f)/i.test(value) ? imageUrl(value) : imageUrl(value, pixels);
  }
  Element.prototype.setAttribute = function(name, value) {
    return attribute.call(this, name, name.toLowerCase() === "src" && this instanceof HTMLImageElement
      ? source(this, value) : value);
  };
  Object.defineProperty(HTMLImageElement.prototype, "src", {
    ...descriptor,
    set(value: string) {descriptor.set!.call(this, source(this, value));},
  });
}
