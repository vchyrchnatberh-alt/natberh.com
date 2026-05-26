import { FC, useState } from "react";

import s from "./Advantages.module.scss";
import AdvantageCard from "./AdvantageCard";
import { Title } from "components/typography";
import { useTranslation } from "next-i18next";
import { AnimationOnScroll } from "react-animation-on-scroll";

const Advantages: FC = () => {
  const { t } = useTranslation();

  const advantages = [
    {
      id: 1,
      subtitle: t("priceTitle"),
      content: t("priceDescription"),
      icon: "/advantages/priceIcon.svg",
      w: 83,
      h: 83,
    },
    {
      id: 2,
      subtitle: t("qualityTitle"),
      content: t("qualityDescription"),
      icon: "/advantages/qualityIcon.svg",
      w: 78,
      h: 78,
    },
    {
      id: 3,
      subtitle: t("speedTitle"),
      content: t("speedDescription"),
      icon: "/advantages/speedIcon.svg",
      w: 83,
      h: 78,
    },
  ];

  return (
    <section>
      <div className={s.wrapper}>
        <div className={s.titleExist}>
          <AnimationOnScroll animateIn={s.titleAnimation} animateOnce={true}>
            {" "}
            <Title tag="h2">{t("advantagesTitle")}</Title>
          </AnimationOnScroll>
        </div>
        <AnimationOnScroll animateIn={s.listAnimation} animateOnce={true}>
          <ul className={s.list}>
            {advantages.map(({ id, subtitle, content, icon, w, h }) => (
              <AdvantageCard
                key={id}
                subtitle={subtitle}
                content={content}
                icon={icon}
                w={w}
                h={h}
              />
            ))}
          </ul>
        </AnimationOnScroll>
      </div>
    </section>
  );
};

export default Advantages;
