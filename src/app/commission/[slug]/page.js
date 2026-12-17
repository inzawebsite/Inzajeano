import ProjectPage from "@/components/Project/ProjectPage";
import { notFound } from "next/navigation";
import { getStory } from "../../../../utils/fetchData";
import { storyMetadata } from "../../../../utils/seo";

export async function generateMetadata({ params }) {
  const story = await getStory("commission", params.slug);
  if (!story) notFound();
  return storyMetadata(story, "commission", params.slug);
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
