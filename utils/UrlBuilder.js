import imageUrlBuilder from "@sanity/image-url";

const builder = imageUrlBuilder({
  projectId: "30bohj8a",
  dataset: "production",
});

export function sanityImage(source) {
  return builder.image(source).fit("max").auto("format").quality(80);
}

// Keep the existing Sanity crop and use sizes the browser can select by viewport and pixel density.
export function responsiveImage(source, widths, sizes) {
  const image = sanityImage(source);
  const reference = typeof source === "string" ? source : source?.asset?._ref || source?.asset?._id;
  const [, assetWidth, assetHeight] = reference?.match(/-(\d+)x(\d+)-[^-]+$/) ?? [];
  const originalWidth = Number(assetWidth);
  const candidates = originalWidth
    ? [...new Set(widths.map((width) => Math.min(width, originalWidth)))]
    : widths;
  const resized = (width) => image.width(width).url();

  const src = resized(candidates[Math.min(2, candidates.length - 1)]);
  // Match Sanity's crop rectangle so the reserved aspect ratio also fits cropped assets.
  const rect = source?.crop && new URL(src).searchParams.get("rect")?.split(",");
  const width = Number(rect?.[2] ?? assetWidth);
  const height = Number(rect?.[3] ?? assetHeight);

  return {
    src,
    width: width || undefined,
    height: height || undefined,
    srcSet: candidates.map((width) => `${resized(width)} ${width}w`).join(", "),
    sizes,
  };
}

export function imageAlt(source) {
  return source?.caption?.trim() || source?.alt?.trim() || "";
}
