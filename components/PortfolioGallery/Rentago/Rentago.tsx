import { FC, useEffect, useState } from "react";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";

import s from "./style.module.scss";
import { useTranslation } from "next-i18next";
import { rentagoImages, techStackList } from "data";
import PortfolioCanvas from "components/Canvases/PortfolioCanvas";
import { photosLink } from "data/photosLink";

const Rentago: FC = () => {
  const { t } = useTranslation();
  const [isDesktop, setIsDesktop] = useState(false)
  const mediaQuery = useMediaQuery({ query: "(min-width: 1200px)" })
    
  useEffect(() => {
    setIsDesktop(mediaQuery)
  }, [mediaQuery])

  const images: string[] = [
    `${photosLink}/rentago/rentagoPersonalInform.png`,
    `${photosLink}/rentago/rentagoBookings.png`,
    `${photosLink}/rentago/rentagoPayments.png`,
    `${photosLink}/rentago/rentagoProperties.png`,
    `${photosLink}/rentago/rentagoRegistration.png`,
    `${photosLink}/rentago/rentagoAddPayment.png`,
  ];

  return (
    <section className={s.section}>
      <div className={s.contentBack}>
        <Image
          className={s.imgLogo}
          src={`${photosLink}/rentago/rentagoLogo.png`}
          width={302}
          height={81}
          alt="Rentago logo"
        />
        <p className={s.content}>{t("rentagoSubtitle")}</p>
      </div>
      <Image
        className={s.imgLaptop}
        src={`${photosLink}/rentago/rentagoMacbookPro.png`}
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
        <p className={s.content}>{t("rentagoDescription1")}</p>
      </div>
      {isDesktop ? (
        <div className={s.canvasContainer}>
          <PortfolioCanvas className={s.canvas} width={1130} height={500} images={images}/>
        </div>
      ) : (
        <ul className={s.versionList}>
          {rentagoImages.map(({ id, src, alt }) => (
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

export default Rentago;
