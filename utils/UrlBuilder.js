import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";

export const client = createClient({
  apiVersion: "2022-03-07",
  dataset: "production",
  projectId: "30bohj8a",
  useCdn: true,
});

const builder = imageUrlBuilder(client);

export function urlFor(source) {
  return builder.image(source);
}

// Keep the existing Sanity crop and use sizes the browser can select by viewport and pixel density.
export function responsiveImage(source, widths, sizes) {
  const image = urlFor(source);
  const reference = typeof source === "string" ? source : source?.asset?._ref || source?.asset?._id;
  const originalWidth = Number(reference?.match(/-(\d+)x\d+-[^-]+$/)?.[1]);
  const candidates = originalWidth
    ? [...new Set(widths.map((width) => Math.min(width, originalWidth)))]
    : widths;
  const resized = (width) => image.width(width).fit("max").auto("format").url();

  return {
    src: resized(candidates[Math.min(2, candidates.length - 1)]),
    srcSet: candidates.map((width) => `${resized(width)} ${width}w`).join(", "),
    sizes,
  };
}

export function imageAlt(source) {
  return source?.caption?.trim() || source?.alt?.trim() || "";
}
