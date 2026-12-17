import ProjectPage from "@/components/Project/ProjectPage";
import { notFound } from "next/navigation";
import { getSiteInfo, getStory } from "../../../../utils/fetchData";
import { storyMetadata } from "../../../../utils/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  const { commissions } = await getSiteInfo();
  return commissions.map(({ slug }) => ({ slug: slug.current }));
}

export async function generateMetadata({ params }) {
  const story = await getStory("commission", params.slug);
  if (!story) notFound();
  return storyMetadata(story, "commission");
}

export default async function Page({ params }) {
  const story = await getStory("commission", params.slug);
  if (!story) notFound();
  return (
    <div>
      <ProjectPage projectData={story} portfolioImages={story.images} />
    </div>
  );
}
