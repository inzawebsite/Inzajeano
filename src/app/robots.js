import { isPreviewDeployment, siteUrl } from "../../utils/seo";

export const dynamic = "force-static";

export default function robots() {
  if (isPreviewDeployment()) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
