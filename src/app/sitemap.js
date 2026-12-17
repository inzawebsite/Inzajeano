import { getSiteInfo } from "../../utils/fetchData";
import { canonicalPath, siteUrl, storyPath } from "../../utils/seo";

export const dynamic = "force-static";

export default async function sitemap() {
  const { projects, commissions } = await getSiteInfo();
  const paths = ["/", "/biography", "/contact", "/journal"].map((path) => ({
    url: new URL(canonicalPath(path), siteUrl).href,
  }));
  for (const [section, stories] of [["project", projects], ["commission", commissions]]) {
    for (const story of stories) {
      paths.push({
        url: new URL(canonicalPath(storyPath(section, story.slug.current)), siteUrl).href,
        lastModified: story._updatedAt,
      });
    }
  }
  return paths;
}
