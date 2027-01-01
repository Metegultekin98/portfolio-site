import Head from "next/head";
import { siteUrl } from "../options/site";

interface SiteHeadProps {
  title: string;
  description: string;
  path: string;
}

export default function SiteHead({ title, description, path }: SiteHeadProps) {
  const url = `${siteUrl}${path}`;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Mete Gültekin" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${siteUrl}/images/preview.jpg`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content="Mete Gültekin, full stack and mobile developer, in front of a striped sun and a neon grid"
      />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}
