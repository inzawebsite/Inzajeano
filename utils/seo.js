import { sanityImage } from "./UrlBuilder";

export const siteUrl = "https://inzajeano.com";
export const siteName = "Inzajeano Latif";
export const siteDescription = "Documentary photography, portraiture and editorial commissions by Inzajeano Latif.";

export function isPreviewDeployment() {
  const context = process.env.CONTEXT;
  const cloudflareBranch = process.env.CF_PAGES_BRANCH;
  return (
    process.env.VERCEL_ENV === "preview" ||
    context === "deploy-preview" ||
    context === "branch-deploy" ||
    Boolean(cloudflareBranch && cloudflareBranch !== "main")
  );
}

export function storyPath(section, slug) {
  return `/${section}/${encodeURIComponent(slug)}`;
}

export function canonicalPath(path) {
  return path.endsWith("/") ? path : `${path}/`;
}

export function canonicalUrl(path) {
  return new URL(canonicalPath(path), siteUrl).href;
}

export function pageMetadata({ title, path, description, image }) {
  const canonical = canonicalUrl(path);
  const socialTitle = `${title} | ${siteName}`;
  const socialImage = image?.asset && {
    url: sanityImage(image).width(1200).url(),
    alt: image.alt || title,
  };
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: socialTitle,
      description,
      url: canonical,
      siteName,
      type: "website",
      locale: "en_GB",
      ...(socialImage && { images: [socialImage] }),
    },
    twitter: {
      title: socialTitle,
      description,
      card: socialImage ? "summary_large_image" : "summary",
      ...(socialImage && { images: [socialImage] }),
    },
  };
}

export function storyMetadata(story, section) {
  const text = (Array.isArray(story.info) ? story.info : [])
    .flatMap((block) => (block._type === "block" ? block.children || [] : []))
    .map(({ text }) => text)
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
  const description = text.length > 155
    ? `${text.slice(0, 155).replace(/\s+\S*$/, "")}…`
    : text;
  return pageMetadata({
    title: story.title,
    path: storyPath(section, story.slug.current),
    description: description || `${story.title}, a photography ${section === "commission" ? "commission" : "project"} by ${siteName}.`,
    image: story.images?.find((image) => image?.asset),
  });
}
