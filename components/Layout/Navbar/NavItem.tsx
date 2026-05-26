import React, { FC } from "react";
import Link from "next/link";
import { DownOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Dropdown, Space } from "antd";
import s from "./Navbar.module.scss";
import { useTranslation } from "next-i18next";

interface ItemProps {
  isOpen: boolean;
  path: string;
  title: string;
  onClick?: (
    e: React.TouchEvent<HTMLElement> | React.MouseEvent<HTMLElement>
  ) => void;
  pathname: string;
}

const NavItem: FC<ItemProps> = ({ isOpen, path, title, onClick, pathname }) => {
  const { t } = useTranslation();

  const items: MenuProps["items"] = [
    {
      label: <Link href="/cooperation/vacancies">{t("vacancies")}</Link>,
      key: "0",
    },
    {
      label: <Link href="/cooperation/recruting">{t("recruting")}</Link>,
      key: "1",
    },
  ];
  return (
    <li
      className={!isOpen ? s.navitem : s.navitem + " " + s.active}
      onClick={onClick}
    >
      {/* {path === "/cooperation" ? (
        isMobile ? (
          <Link
            href="/cooperation/vacancies"
            className={s.navlink}
          >
            {t("cooperation")}
          </Link>
        ) : (
          <Dropdown menu={{ items }}>
            <a onClick={(e) => e.preventDefault()}>
              <Space className={s.space}>
                {t("cooperation")}
                <DownOutlined />
              </Space>
            </a>
          </Dropdown>
        )
      ) : ( */}
        <Link
          href={path}
          className={
            pathname === path && title !== "natberh"
              ? s.navlink__active
              : title === "natberh"
              ? s.navlink__logo
              : s.navlink
          }
        >
          {title}
        </Link>
      {/* )} */}
    </li>
  );
};

export default NavItem;
