import NewsApp from "@/components/News/NewsApp";
import { fetchData } from "../../../utils/fetchData";
import { pageMetadata } from "../../../utils/seo";

export const metadata = pageMetadata({
  title: "Journal",
  path: "/journal",
  description: "News and updates about the photography and projects of Inzajeano Latif.",
});

const page = async () => {
  const newsData = await fetchData('*[_type == "journel"]');

  return (
    <div>
      <NewsApp newsData={newsData} />
    </div>
  );
};

export default page;
