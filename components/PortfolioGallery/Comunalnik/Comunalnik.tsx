import Image from "next/image";

import s from "./style.module.scss";
import { useTranslation } from "next-i18next";
import {
  comunalnikImages,
  comunalnikTechStackList,
} from "data";
import { photosLink } from "data/photosLink";

const Comunalnik = () => {
  const { t } = useTranslation();

  return (
    <section className={s.section}>
      <div className={s.contentBack}>
        <h2 className={s.subtitle}>КОМУНАЛЬНИК</h2>
        <p className={s.content}>{t("comDescription1")}</p>
      </div>
      <Image
        className={s.imgLaptop}
        src={`${photosLink}/comunalnik/comunalnikMacbookPro.png`}
        width={955}
        height={560}
        alt="Site example laptop version"
        priority={true}
      />
      <ul className={s.techStackList}>
        {comunalnikTechStackList.map(({ id, src, alt }) => (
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
        <p className={s.content}>{t("comDescription2")}</p>
      </div>
      <ul className={s.versionList}>
        {comunalnikImages.map(({ id, src, alt }) => (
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

export default Comunalnik;
