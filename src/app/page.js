import App from "@/components/App/App";
import { fetchData } from "../../utils/fetchData";
import { pageMetadata, siteDescription } from "../../utils/seo";

function getPortfolio() {
  return fetchData('*[_type == "portfolio"][0]{images}');
}

export async function generateMetadata() {
  const portfolio = await getPortfolio();
  return pageMetadata({
    title: "Documentary and Portrait Photographer",
    path: "/",
    description: siteDescription,
    image: portfolio?.images?.find((image) => image?.asset),
  });
}

export default async function Home() {
  const portfolio = await getPortfolio();
  return (
    <main>
      <App portfolioImages={portfolio?.images || []} />
    </main>
  );
}
