const sanityQueryUrl =
  "https://30bohj8a.api.sanity.io/v2022-03-07/data/query/production";

export async function fetchData(query, parameters = {}) {
  const url = new URL(sanityQueryUrl);
  url.searchParams.set("query", query);
  for (const [name, value] of Object.entries(parameters)) {
    url.searchParams.set(`$${name}`, JSON.stringify(value));
  }

  const response = await fetch(url, { next: { revalidate: 300 } });
  if (!response.ok) {
    throw new Error(`Sanity responded with HTTP ${response.status}`);
  }
  const data = await response.json();
  return data.result;
}

export function getSiteInfo() {
  return fetchData(`{
    "projects": *[_type == "project" && defined(slug.current)] | order(orderRank asc) {
      title, slug, _updatedAt
    },
    "commissions": *[_type == "commission" && defined(slug.current)] | order(orderRank asc) {
      title, slug, _updatedAt
    },
    "settings": *[_type == "portfolio"][0]{siteTitle, siteDescription}
  }`);
}

export function getStory(type, routeSlug) {
  // Next.js 14 encodes App Router params during prerendering.
  const slug = decodeURIComponent(routeSlug);
  return fetchData("*[_type == $type && slug.current == $slug][0]", { type, slug });
}
