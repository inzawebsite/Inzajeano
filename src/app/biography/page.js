import ContactApp from "@/components/Contact/ContactApp";
import { fetchData } from "../../../utils/fetchData";
import { pageMetadata } from "../../../utils/seo";

export const metadata = pageMetadata({
  title: "Biography",
  path: "/biography",
  description: "About Inzajeano Latif, documentary photographer and educator with roots in Bradford and Tottenham.",
});

const page = async () => {
  const contactData = await fetchData('*[_type == "bio"][0]');

  return (
    <div>
      <ContactApp contactData={contactData} />
    </div>
  );
};

export default page;
