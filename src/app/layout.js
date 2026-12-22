import "./globals.css";
import NavigationProvider from "@/components/Sidebar/NavigationProvider";
import { getSiteInfo } from "../../utils/fetchData";
import { isPreviewDeployment, siteDescription, siteName, siteUrl } from "../../utils/seo";

export async function generateMetadata() {
  const { settings } = await getSiteInfo();
  const name = settings?.siteTitle?.replace(/\s+/g, " ").trim() || siteName;
  const description = settings?.siteDescription?.trim();
  return {
    metadataBase: new URL(siteUrl),
    title: { default: name, template: `%s | ${name}` },
    description: description && description.toLowerCase() !== "portfolio" ? description : siteDescription,
    ...(isPreviewDeployment() && { robots: { index: false, follow: false } }),
  };
}

export default async function RootLayout({ children }) {
  const { projects, commissions } = await getSiteInfo();
  const links = {
    projects: projects.map(({ title, slug }) => ({ title, slug })),
    commissions: commissions.map(({ title, slug }) => ({ title, slug })),
  };
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/FontsFree-Net-AvenirLTStd-Book.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
      </head>
      <body>
        <NavigationProvider links={links}>{children}</NavigationProvider>
      </body>
    </html>
  );
}
