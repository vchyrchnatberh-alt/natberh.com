import Head from "next/head";
import PortfolioGallery from "components/PortfolioGallery";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "react-i18next";
import { MetaTags } from "components/MetaTags/MetaTags";

export default function Portfolio() {
  const { t } = useTranslation();

  return (
    <>
      <MetaTags
        metaDescription="metaDescriptionPortfolio"
        metaTitle="portfolioMetaTitle"
        metaKeywords="metaKeywordsPortfolio"
        ogTitle="portfolioMetaTitle"
        ogDescription="metaDescriptionPortfolio"
        url={"/portfolio"}
        twitterTitle="portfolioMetaTitle"
        twitterDescription="metaDescriptionPortfolio"
      />
      <PortfolioGallery />
    </>
  );
}

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
    },
  };
}
