import SiteFrame from "../App/SiteFrame";
import ContactPage from "./ContactPage";

export default function ContactApp({ contactData }) {
  return (
    <SiteFrame>
      <ContactPage contactData={contactData} />
    </SiteFrame>
  );
}
