import { MetaTags } from "components/MetaTags/MetaTags";
import PartnersPage from "components/PartnersPage";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

const Partners = () => {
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
      <PartnersPage/>
    </>
  )
}

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
    },
  };
}

export default Partners
