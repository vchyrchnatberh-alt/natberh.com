import { FC } from "react";

import s from "./ServicesGallery.module.scss";
import { useTranslation } from "next-i18next";
import ServiceGalleryCard from "./ServiceGalleryCard";


const ServicesGallery: FC = () => {
  const { t } = useTranslation();


  const serviceGallery = [
    {
      id: 1,
      title: "Mobile App",
      icon: "/services/mobileApp.svg",
      w: 35,
      h: 60,
      itemTitle: t('mobileAppsDevelopment'),
      description: [
        t('MAD1'),
        t('MAD2'),
        t('MAD3'),
      ],
    },
    {
      id: 2,
      title: "UI/UX",
      icon: "/services/UXUI.svg",
      w: 73.72,
      h: 60,
      itemTitle: "UI/UX",
      description: [
        t('UIUX1'),
        t('UIUX2'),
        t('UIUX3'),
        t('UIUX4'),
      ],
    },
    {
      id: 3,
      title: "Web App",
      icon: "/services/webApp.svg",
      w: 87.38,
      h: 60,
      itemTitle: t('webApplicationDevelopment'),
      description: [
        t('WAD1'),
        t('WAD2'),
        t('WAD3'),
        t('WAD4'),
      ],
    },
    {
      id: 4,
      title: "Quality Assurance",
      icon: "/services/QA.svg",
      w: 59.95,
      h: 60,
      itemTitle: t('qualityAssurance'),
      description: [
        t('QA1'),
        t('QA2'),
        t('QA3'),
        t('QA4'),
      ],
    },
    {
      id: 5,
      title: "Project Management",
      icon: "/services/ProM.svg",
      w: 76.35,
      h: 60,
      itemTitle: t('projectManagement'),
      description: [
        t('PM1'),
        t('PM2'),
        t('PM3'),
        t('PM4'),
      ],
    },
    {
      id: 6,
      title: "Custom Software Development",
      icon: "/services/CustomSoftwareDev.svg",
      w: 73.93,
      h: 60,
      itemTitle: t('customSoftwareDevelopment'),
      description: [
        t('CSD1'),
        t('CSD2'),
        t('CSD3'),
        t('CSD4'),
      ],
    },
  ];

  return (
    <section>
      <div className={s.wrapper}>
        <h1 className={s.title}>{t('servicesPageTitle')}</h1>
        <p className={s.content}>
          {t('servicesPageText')}
        </p>
        <ul className={s.list}>
          {serviceGallery.map(
            ({ id, title, icon, w, h, itemTitle, description }) => (
              <ServiceGalleryCard
                key={id}
                title={title}
                icon={icon}
                w={w}
                h={h}
                itemTitle={itemTitle}
                description={description}
              />
            )
          )}
        </ul>
      </div>
    </section>
  );
};

export default ServicesGallery;
