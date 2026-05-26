import { FC, useEffect, useState } from "react";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";

import s from "./style.module.scss";
import { useTranslation } from "next-i18next";
import PortfolioCanvas from "components/Canvases/PortfolioCanvas";
import { SteelballsImages } from "data/SteelballsImages";
import Link from "next/link";
import { photosLink } from "data/photosLink";

const Steelballs: FC = () => {
  const { t } = useTranslation();
  const [isDesktop, setIsDesktop] = useState(false)
  const mediaQuery = useMediaQuery({ query: "(min-width: 1200px)" })
    
  useEffect(() => {
    setIsDesktop(mediaQuery)
  }, [mediaQuery])

  const images: string[] = [
    `${photosLink}/steelballs/image1.png`,
    `${photosLink}/steelballs/image2.png`,
    `${photosLink}/steelballs/image3.png`,
    `${photosLink}/steelballs/image4.png`,
  ];

  return (
    <section className={s.section}>
      <div className={s.contentBack}>
        <h2 className={s.subtitle}><Link href='https://steelballs.com.ua/' target="blank">Steelballs</Link></h2>
        <p className={s.content}>{t("SteelballsSubtitle")}</p>
      </div>
      <Image
        className={s.imgLaptop}
        src={`${photosLink}/steelballs/SteelballsMacbook.png`}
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
        <p className={s.content}>{t("SteelballsDescription")}</p>
      </div>
      {isDesktop ? (
        <div className={s.canvasContainer}>
          <PortfolioCanvas className={s.canvas} width={1130} height={500} images={images} imagesPos={[-342, 500]}/>
        </div>
      ) : (
        <ul className={s.versionList}>
          {SteelballsImages.map(({ id, src, alt }) => (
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

export default Steelballs;
