import { Helmet } from "react-helmet-async";
import { personalInfo } from "@/data/portfolio-data";

interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
  type?: "website" | "article";
  image?: string;
}

export const SEO = ({
  title,
  description = personalInfo.description,
  path = "",
  type = "website",
  image = "/og-image.png",
}: SEOProps) => {
  const siteTitle = "Nikhil Pise — ML Engineer & AI Agent Builder";
  const fullTitle = title ? `${title} | ${personalInfo.name}` : siteTitle;
  const url = `https://nikhilpise.dev${path}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personalInfo.name,
    url,
    jobTitle: personalInfo.title,
    sameAs: [personalInfo.github, personalInfo.linkedin],
    description: personalInfo.description,
  };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* JSON-LD */}
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
};
