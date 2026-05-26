import Stepper2_0 from "components/Stepper2_0";
import { Title } from "components/typography";
import React from "react";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useTranslation } from "next-i18next";
import s from "./style.module.scss";

const StageOfProject2_0 = () => {
  const { t } = useTranslation();

  return (
    <div className={s.container}>
      <AnimationOnScroll animateIn={s.animation} animateOnce={true} offset={50}>
        <Title tag="h2">{t("stagesOfProject")}</Title>
      </AnimationOnScroll>
      <Stepper2_0 />
    </div>
  );
};

export default StageOfProject2_0;
