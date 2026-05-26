import { FC, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import s from "./Footer.module.scss";
import { socialIcons } from "data";
import Image from "next/image";
import { useTranslation } from "next-i18next";
import { useMediaQuery } from "react-responsive";

const Footer: FC = () => {
  const { pathname } = useRouter();
  const { t } = useTranslation();

  const [isMobile, setIsMobile] = useState(false);
  const mediaQuery = useMediaQuery({ query: "(max-width: 767px)" });

  useEffect(() => {
    setIsMobile(mediaQuery);
  }, [mediaQuery]);

  const navigation = [
    { id: 1, title: t("home"), path: "/" },
    { id: 2, title: t("services"), path: "/services" },
    { id: 3, title: t("portfolio"), path: "/portfolio" },
    { id: 4, title: t("cooperation"), path: "/cooperation/recruting" },
  ];

  const { id, href, src, w, h, alt } = socialIcons[0];

  const year = new Date();

  return (
    <footer>
      <div className={s.wrapper}>
        <Link className={s.logo} href="/">
          natberh
        </Link>
        {!isMobile && (
          <ul className={s.navlist}>
            {navigation.map(({ id, title, path }) => (
              <li key={id} className={s.navitem}>
                <Link
                  href={path}
                  className={pathname === path ? s.navlink__active : s.navlink}
                >
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        )}
        <ul className={s.socialList}>
          {/* {socialIcons.map(({ id, href, src, w, h, alt }) => (
            <li key={id}>
              <a href={href} target="_blank" rel="noreferrer">
                <Image src={src} width={w} height={h} alt={alt} />
              </a>
            </li>
          ))} */}
          <li>
            <a href={href} target="_blank" rel="noreferrer">
              <Image src={src} width={w} height={h} alt={alt} />
            </a>
          </li>
        </ul>
        <p className={s.content}>&copy; {year.getFullYear()}</p>
      </div>
    </footer>
  );
};

export default Footer;
