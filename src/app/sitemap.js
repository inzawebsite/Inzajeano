import { getSiteInfo } from "../../utils/fetchData";
import { canonicalUrl, storyPath } from "../../utils/seo";

export const dynamic = "force-static";

export default async function sitemap() {
  const { projects, commissions } = await getSiteInfo();
  const paths = ["/", "/biography", "/contact"].map((path) => ({
    url: canonicalUrl(path),
  }));
  for (const [section, stories] of [["project", projects], ["commission", commissions]]) {
    for (const story of stories) {
      paths.push({
        url: canonicalUrl(storyPath(section, story.slug.current)),
        lastModified: story._updatedAt,
      });
    }
  }
  return paths;
}
