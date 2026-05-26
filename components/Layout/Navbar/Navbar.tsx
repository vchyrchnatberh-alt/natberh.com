import { FC, useState, useEffect } from "react";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { useMediaQuery } from "react-responsive";
import React from "react";

import s from "./Navbar.module.scss";
import Logo from "./Logo";
import Locale from "./Locale";
import BurgerButton from "components/buttons/BurgerButton";
import NavItem from "./NavItem";
import Image from "next/image";
import cn from 'classnames'

const Navbar: FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useRouter();
  const { t } = useTranslation();
  const {locale} = useRouter()

  const [contentLoaded, setContentLoaded] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setContentLoaded(true);
    };

    loadData();
  }, []);

  const [isMobile, setIsMobile] = useState(false);
  const mediaQuery = useMediaQuery({ query: "(max-width: 915px)" });

  useEffect(() => {
    setIsMobile(mediaQuery);
  }, [mediaQuery]);

  const handleToggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Escape") {
        handleToggleMenu();
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  });

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleToggleMenu();
    }
  };
  const navigation = [
    { id: 1, title: t("home"), path: "/" },
    { id: 2, title: t("services"), path: "/services" },
    { id: 3, title: t("portfolio"), path: "/portfolio" },
    { id: "logo", title: "natberh", path: "/" },
    { id: 5, title: t("productsNav"), path: "/products" },
    { id: 6, title: t("partners"), path: "/partners" },
    { id: 7, title: t("contactUsButton"), path: "/contacts" },
  ];

  return (
    <nav className={s.nav}>
      <Logo />
      <div className={!isOpen ? s.navmenu : s.navmenu + " " + s.active}>
        <div className={s.blur} onClick={handleBackdropClick} />
        <ul className={cn(s.navlist, locale === 'en' ? s.marginEn : locale === 'uk' ? s.marginUa : s.marginRu)}>
          {contentLoaded &&
            navigation.map(({ id, path, title }) => (
              <NavItem
                key={id}
                path={path}
                title={title}
                isOpen={isOpen}
                onClick={handleToggleMenu}
                pathname={pathname}
              />
            ))}
        </ul>
        {isMobile && contentLoaded && (
          <Image
            className={!isOpen ? s.figureMenu : s.figureMenu + " " + s.active}
            src="/background/burgerMenuFigure.png"
            alt="burger menu figure"
            width={324}
            height={59}
          />
        )}
      </div>
      <Locale />
      <BurgerButton isOpen={isOpen} onClick={handleToggleMenu} />
    </nav>
  );
};

export default Navbar;
