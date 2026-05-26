import { FC, useEffect, useState } from "react";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";

import s from "./style.module.scss";
import { useTranslation } from "next-i18next";
import PortfolioCanvas from "components/Canvases/PortfolioCanvas";
import { ERPSystemImages, techStackList } from "data/ERPSystemImages";
import { photosLink } from "data/photosLink";

const ERPSystem: FC = () => {
  const { t } = useTranslation();
  const [isDesktop, setIsDesktop] = useState(false)
  const mediaQuery = useMediaQuery({ query: "(min-width: 1200px)" })
    
  useEffect(() => {
    setIsDesktop(mediaQuery)
  }, [mediaQuery])

  const images: string[] = [
    `${photosLink}/ERPSystem/image1.png`,
    `${photosLink}/ERPSystem/image2.png`,
    `${photosLink}/ERPSystem/image3.png`,
    `${photosLink}/ERPSystem/image4.png`,
    `${photosLink}/ERPSystem/image5.png`,
  ];

  return (
    <section className={s.section}>
      <div className={s.contentBack}>
        <h2 className={s.subtitle}>{t("ERPSystemTitle")}</h2>
        <p className={s.content}>{t("ERPSystemSubtitle")}</p>
      </div>
      <Image
        className={s.imgLaptop}
        src={`${photosLink}/ERPSystem/ERPSystemMacBook.png`}
        width={955}
        height={560}
        alt="Site example laptop version"
        priority={true}
      />
      <ul className={s.techStackList}>
        {techStackList.map(({ id, src, alt }) => (
          <li key={id}>
            <Image
              className={s.techStackIcon}
              src={src}
              width={103}
              height={103}
              alt={alt}
              priority={true}
            />
          </li>
        ))}
      </ul>
      <div className={s.subcontent}>
        <p className={s.content}>{t("ERPSystemDescription")}</p>
      </div>
      {isDesktop ? (
        <div className={s.canvasContainer}>
          <PortfolioCanvas className={s.canvas} width={1130} height={500} images={images}/>
        </div>
      ) : (
        <ul className={s.versionList}>
          {ERPSystemImages.map(({ id, src, alt }) => (
            <li key={id} className={s.versionItem}>
              <Image
                src={src}
                alt={alt}
                width={540}
                height={384}
                priority={true}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default ERPSystem;
