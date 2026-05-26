import { FC } from "react";
import ServiceCard from "./ServiceCard";
import s from "./Services.module.scss";
import { Description, Title } from "components/typography";
import { useTranslation } from "next-i18next";
import Link from "next/link";
import { AnimationOnScroll } from "react-animation-on-scroll";


const Services: FC = () => {
  const { t } = useTranslation();

  const services = [
    {
      id: 1,
      title: "Custom Software Development",
      icon: "/services/CustomSoftwareDev.svg",
      w: 74,
      h: 60,
      desc:  t('CSD'),
    },
    {
      id: 2,
      title: "Mobile App",
      icon: "/services/mobileApp.svg",
      w: 35,
      h: 60,
      desc: t('MAD'),
    },
    {
      id: 3,
      title: "Quality Assurance",
      icon: "/services/QA.svg",
      w: 60,
      h: 60,
      desc: t('QAD'),
    },
    {
      id: 4,
      title: "Project Managment",
      icon: "/services/ProM.svg",
      w: 76,
      h: 60,
      desc: t('PMD'),
    },
    {
      id: 5,
      title: "Web App",
      icon: "/services/webApp.svg",
      w: 87,
      h: 60,
      desc: t('WAD'),
    },
    {
      id: 6,
      title: "UI/UX",
      icon: "/services/UXUI.svg",
      w: 73,
      h: 60,
      desc: t('UIUX'),
    },
  ];

  return (
    <section>
      <div className={s.wrapper}>
        <div className={s.contentBox}>
          <AnimationOnScroll animateIn={s.titleAnimation} animateOnce={true}>
            <Title tag="h2">{t("servicesTitle")}</Title>
          </AnimationOnScroll>
          <AnimationOnScroll animateIn={s.descriptionAnimation} animateOnce={true}>
            <Description>{t("servicesText")}</Description>
          </AnimationOnScroll>
        </div>

        <AnimationOnScroll animateIn={s.cardsAnimation} offset={0} animateOnce={true}>
          <ul className={s.list}>
            {services.map(({ id, title, icon, w, h, desc }) => (
              <ServiceCard
                key={id}
                title={title}
                icon={icon}
                w={w}
                h={h}
                desc={desc}
              />
            ))}
          </ul>
        </AnimationOnScroll>
      </div>
      <div className={s.linkWrapper}>
      <Link className={s.link} href={"/services"}>
          {t("learnMoreAboutServices")} &#62;
        </Link>
      </div>
    </section>
  );
};

export default Services;
