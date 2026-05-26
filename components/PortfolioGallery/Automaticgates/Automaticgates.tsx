import { FC, useEffect, useState } from "react";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";

import s from "./style.module.scss";
import { useTranslation } from "next-i18next";
import PortfolioCanvas from "components/Canvases/PortfolioCanvas";
import Link from "next/link";
import { AutomaticgatesImages } from "data/AutomaticgatesImages";
import { photosLink } from "data/photosLink";

const Automaticgates: FC = () => {
  const { t } = useTranslation();
  const [isDesktop, setIsDesktop] = useState(false)
  const mediaQuery = useMediaQuery({ query: "(min-width: 1200px)" })
    
  useEffect(() => {
    setIsDesktop(mediaQuery)
  }, [mediaQuery])

  const images: string[] = [
    `${photosLink}/automaticgates/image1.png`,
    `${photosLink}/automaticgates/image2.png`,
    `${photosLink}/automaticgates/image3.png`,
    `${photosLink}/automaticgates/image4.png`,
    `${photosLink}/automaticgates/image5.png`,
    `${photosLink}/automaticgates/image6.png`,
  ];

  return (
    <section className={s.section}>
      <div className={s.contentBack}>
        <h2 className={s.subtitle}><Link href='https://automaticgatemates.com' target="blank">Automaticgates</Link></h2>
        <p className={s.content}>{t("AutomaticgatesSubtitle")}</p>
      </div>
      <Image
        className={s.imgLaptop}
        src={`${photosLink}/automaticgates/AutomaticgatesMacbook.png`}
        width={955}
        height={560}
        alt="Site example laptop version"
        priority={true}
      />
      <Image
        className={s.techStackIcon}
        src={`${photosLink}/termouniversal/termouniversalTechStackW.svg`}
        width={103}
        height={103}
        alt="icon Wordpress"
        priority={true}
      />
      <div className={s.subcontent}>
        <p className={s.content}>{t("AutomaticgatesDescription")}</p>
      </div>
      {isDesktop ? (
        <div className={s.canvasContainer}>
          <PortfolioCanvas className={s.canvas} width={1130} height={500} images={images} imagesPos={[-342, 500]}/>
        </div>
      ) : (
        <ul className={s.versionList}>
          {AutomaticgatesImages.map(({ id, src, alt }) => (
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

export default Automaticgates;
