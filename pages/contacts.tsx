import { MetaTags } from "components/MetaTags/MetaTags";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export default function Contacts() {
  return (
    <>
      <MetaTags
        metaDescription="metaDescriptionContacts"
        metaTitle="contactsMetaTitle"
        metaKeywords="metaKeywordsContacts"
        ogTitle="contactsMetaTitle"
        ogDescription="metaDescriptionContacts"
        url={"/contacts"}
        twitterTitle="contactsMetaTitle"
        twitterDescription="metaDescriptionContacts"
      />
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
