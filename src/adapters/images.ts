import {imageUrl, originalImageUrl} from "./image-url";

// Install before the restored renderer creates its first image, avoiding an
// original-size request followed by a second thumbnail request.
export function installSizedImages() {
  const attribute = Element.prototype.setAttribute;
  const descriptor = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "src")!;
  function source(image: HTMLImageElement, value: string) {
    if (image.hasAttribute("data-onefolio-original")) return originalImageUrl(value);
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
