import CooperationHeader from "components/CooperationHeader";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import { useTranslation } from "react-i18next";

export default function Cooperation() {
  const { t } = useTranslation();

  return (
    <>
      <Head>
        <title>{t("сooperationTitle")}</title>
      </Head>
      {/* <CooperationHeader /> */}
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
