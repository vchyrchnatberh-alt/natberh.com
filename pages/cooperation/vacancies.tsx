import CooperationHeader from "components/CooperationHeader";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import VacanciesScreen from "screens/VacanciesScreen";
import Head from "next/head";
import { useTranslation } from "react-i18next";

const Vacancies = () => {
  const { t } = useTranslation();

  return (
    <>
      <Head>
        <title>{t("vacanciesMetaTitle")}</title>
      </Head>
      <div>
        <CooperationHeader />
        <VacanciesScreen />
      </div>
    </>
  );
};
export default Vacancies;

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
    },
  };
}
