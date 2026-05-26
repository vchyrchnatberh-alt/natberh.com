import { MetaTags } from "components/MetaTags/MetaTags";
import ServicesGallery from "components/ServicesGallery";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export default function Services() {
  return (
    <>
      <MetaTags
        metaDescription="metaDescriptionServices"
        metaTitle="servicesMetaTitle"
        metaKeywords="metaKeywordsServices"
        ogTitle="servicesMetaTitle"
        ogDescription="metaDescriptionServices"
        url={"/services"}
        twitterTitle="servicesMetaTitle"
        twitterDescription="metaDescriptionServices"
      />

      <ServicesGallery />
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
