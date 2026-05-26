import React, { useEffect, useState } from "react";
import SvgAd from "react-flags-select/build/components/Flags/Countries/Ad";
import { useTranslation } from "next-i18next";
import Image from "next/image";
import s from "./style.module.scss";
import StepperItem from "./StepperItem";
import { useMediaQuery } from "react-responsive";
import { AnimationOnScroll } from "react-animation-on-scroll";

export interface itemProps {
  id: number;
  title: string;
  description: string;
}

const Stepper2_0 = () => {
  const { t } = useTranslation();

  const [isMobile, setIsMobile] = useState(false)
  const mediaQuery = useMediaQuery({ query: "(max-width: 520px)" })
    
  useEffect(() => {
    setIsMobile(mediaQuery)
  }, [mediaQuery])

  const items: itemProps[] = [
    {
      id: 1,
      title: t("stage1"),
      description: t("stage1Description"),
    },
    {
      id: 2,
      title: t("stage2"),
      description: t("stage2Description"),
    },
    {
      id: 3,
      title: t("stage3"),
      description: t("stage3Description"),
    },
    {
      id: 4,
      title: t("stage4"),
      description: t("stage4Description"),
    },
    {
      id: 5,
      title: t("stage5"),
      description: t("stage5Description"),
    },
    {
      id: 6,
      title: t("stage6"),
      description: t("stage6Description"),
    },
    {
      id: 7,
      title: t("stage7"),
      description: t("stage7Description"),
    },
  ];

  return (
    <AnimationOnScroll animateIn={s.animation} animateOnce={true} offset={0}>
      <div className={s.container}>
        {items.map((item) => (
          <StepperItem item={item} key={item.id} />
        ))}
        <svg
          width={isMobile ? "320" : "454"}
          height={isMobile ? "660" : "831"}
          viewBox="0 0 454 831"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7 0V17C7 35.2 21.8 50 40 50C172.3 50 343.3 50 414.1 50C432.3 50 447 64.8 447 83V104.5"
            stroke="white"
            strokeWidth="6"
          />
          <path
            d="M447 142V160C447 178.2 432.2 193 414 193H40C21.8 193 7 207.8 7 226V254"
            stroke="white"
            strokeWidth="6"
          />
          <path
            d="M7 285.5V303C7 321.2 21.8 336 40 336H414C432.2 336 447 350.8 447 369V396"
            stroke="white"
            strokeWidth="6"
          />
          <path
            d="M447 423.5V446C447 464.2 432.2 479 414 479H40C21.8 479 7 493.8 7 512V539.5"
            stroke="white"
            strokeWidth="6"
          />
          <path
            d="M7 566V589C7 607.2 21.8 622 40 622H414C432.2 622 447 636.8 447 655V681"
            stroke="white"
            strokeWidth="6"
          />
          <path
            d="M447 712V732C447 750.2 432.2 765 414 765H40C21.8 765 7 779.8 7 798V823"
            stroke="white"
            strokeWidth="6"
          />
        </svg>
      </div>
    </AnimationOnScroll>
  );
};

export default Stepper2_0;
