import { FC } from "react";
import { useTranslation } from "next-i18next";
import CleanWoodLand from "./CleanWoodland/CleanWoodLand";
import Comunalnik from "./Comunalnik";

import s from "./PortfolioGallery.module.scss";
import Rentago from "./Rentago/Rentago";
import TermoUniversal from "./TermoUniversal";
import ERPSystem from "./ERPSystem";
import Steelballs from "./Steelballs";
import Automaticgates from "./Automaticgates";

const PortfolioGallery: FC = () => {
  const { t } = useTranslation();
  return (
    <div className={s.wrapper}>
      <h1 className={s.title}>{t("portfolioPageTitle")}</h1>
      <p className={s.content}>{t("portfolioPageContent1")}</p>
      <Automaticgates/>
      <ERPSystem/>  
      <Rentago />
      <p className={s.content}>{t("portfolioPageContent2")}</p>
      <TermoUniversal />
      <CleanWoodLand />
      <Comunalnik />
      <Steelballs/>
    </div>
  );
};

export default PortfolioGallery;
