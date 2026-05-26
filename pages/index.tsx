import Hero from "../components/Hero";
import Advantages from "components/Advantages";
import Services from "components/Services";
import Technology from "components/Technology";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import StageOfProject2_0 from "components/StagesOfProject2_0/StageOfProject2_0";
import { MetaTags } from "components/MetaTags/MetaTags";

export default function Home() {
  return (
    <>
      <MetaTags
        metaDescription="metaDescriptionHome"
        metaTitle="homeTitle"
        metaKeywords="metaKeywordsHome"
        ogTitle="homeTitle"
        ogDescription="metaDescriptionHome"
        url={"/"}
        twitterTitle="homeTitle"
        twitterDescription="metaDescriptionHome"
      />

      <Hero />
      <Services />
      <StageOfProject2_0 />
      <Advantages />
      <Technology />
    </>
  );
}

export const getStaticProps = async ({ locale }: { locale: string }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
    },
  };
};
