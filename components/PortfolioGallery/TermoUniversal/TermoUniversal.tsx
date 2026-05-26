import { FC } from "react";
import Image from "next/image";

import s from "./style.module.scss";
import { useTranslation } from "next-i18next";
import { termouniversalImages } from "data";
import { photosLink } from "data/photosLink";


const TermoUniversal: FC = () => {
  const { t } = useTranslation()
  return (
    <section className={s.section}>
      <div className={s.contentBack}>
      <h2 className={s.subtitle}>TermoUniversal</h2>
        <p className={s.content}>{t('TUDescription1')}</p>
      </div>
      <Image
        className={s.imgLaptop}
        src={`${photosLink}/termouniversal/termouniversalMacbookPro.png`}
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
        <p className={s.content}>{t('TUDescription2')}</p>
      </div>
      <ul className={s.versionList}>
        {termouniversalImages.map(({ id, src, alt }) => (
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
    </section>
  );
};

export default TermoUniversal;
