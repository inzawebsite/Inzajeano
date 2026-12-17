import ContactApp from "@/components/Contact/ContactApp";
import { fetchData } from "../../../utils/fetchData";
import { pageMetadata } from "../../../utils/seo";

export const metadata = pageMetadata({
  title: "Contact",
  path: "/contact",
  description: "Contact Inzajeano Latif about photography commissions, prints, workshops and artist talks.",
});

const page = async () => {
  const contactData = await fetchData('*[_type == "contact"][0]');

  return (
    <div>
      <ContactApp contactData={contactData} />
    </div>
  );
};

export default page;
