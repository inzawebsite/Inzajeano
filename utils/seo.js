import { urlFor } from "./UrlBuilder";

export const siteUrl = "https://inzajeano.com";
export const siteName = "Inzajeano Latif";
export const siteDescription = "Documentary photography, portraiture and editorial commissions by Inzajeano Latif.";

export function isPreviewDeployment() {
  const context = process.env.CONTEXT;
  return process.env.VERCEL_ENV === "preview" || context === "deploy-preview" || context === "branch-deploy";
}

export function storyPath(section, slug) {
  return `/${section}/${encodeURIComponent(slug)}`;
}

export function pageMetadata({ title, path, description, image }) {
  const socialTitle = `${title} | ${siteName}`;
  const socialImage = image?.asset && {
    url: urlFor(image).width(1200).fit("max").url(),
    alt: image.alt || title,
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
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

export function storyMetadata(story, section, slug) {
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
    path: storyPath(section, slug),
    description: description || `${story.title}, a photography ${section === "commission" ? "commission" : "project"} by ${siteName}.`,
    image: story.images?.find((image) => image?.asset),
  });
}
