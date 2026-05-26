import React from "react";
import Head from "next/head";
import { useTranslation } from "react-i18next";

interface MetaTagsProps {
  metaDescription: string;
  metaKeywords: string;
  metaTitle: string;
  ogTitle: string;
  ogDescription: string;
  url: string;
  twitterTitle: string;
  twitterDescription: string;
}

export const MetaTags: React.FC<MetaTagsProps> = ({
  metaDescription,
  metaKeywords,
  metaTitle,
  ogTitle,
  ogDescription,
  url,
  twitterTitle,
  twitterDescription,
}) => {
  const { t } = useTranslation();

  const image = "/public/favicon/android-chrome-512x512.png";

  const translate = (key: string) => t(key, { defaultValue: "" });

  return (
    <Head>
      <meta charSet="UTF-8" />
      <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="description" content={translate(metaDescription)} />
      <meta name="keywords" content={translate(metaKeywords)} />
      <meta name="author" content="Natberh" />
      <title>{translate(metaTitle)}</title>
      {/* Open Graph Meta Tags (for social media sharing) */}
      <meta property="og:title" content={translate(ogTitle)} />
      <meta property="og:description" content={translate(ogDescription)} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content="Natberh" />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      {/* Twitter Meta Tags (for Twitter Cards) */}
      <meta name="twitter:card" content={image} />
      <meta name="twitter:title" content={translate(twitterTitle)} />
      <meta
        name="twitter:description"
        content={translate(twitterDescription)}
      />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content="Natberh" />
    </Head>
  );
};
