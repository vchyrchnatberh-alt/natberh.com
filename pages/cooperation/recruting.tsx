import CooperationHeader from "components/CooperationHeader";
import { MetaTags } from "components/MetaTags/MetaTags";
import RecrutingBlock from "components/RecrutingBlock/RecrutingBlock";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

const Recruting = () => {
  return (
    <>
      <MetaTags
        metaDescription="metaDescriptionRecruiting"
        metaTitle="recruitingMetaTitle"
        metaKeywords="metaKeywordsRecruiting"
        ogTitle="recruitingMetaTitle"
        ogDescription="metaDescriptionRecruiting"
        url={"/cooperation/recruting"}
        twitterTitle="recruitingMetaTitle"
        twitterDescription="metaDescriptionRecruiting"
      />
      <div>
        <CooperationHeader />
        <RecrutingBlock />
      </div>
    </>
  );
};
export default Recruting;

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
    },
  };
}
