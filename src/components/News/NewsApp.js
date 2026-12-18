import SiteFrame from "../App/SiteFrame";
import News from "./News";

export default function NewsApp({ newsData }) {
  return (
    <SiteFrame>
      <News newsData={newsData} />
    </SiteFrame>
  );
}
