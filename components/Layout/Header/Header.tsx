import { FC, useState, useEffect } from "react";
import { useRouter } from "next/router";
import Navbar from "components/Layout/Navbar";
import s from "./Header.module.scss";

const Header: FC = () => {
  const [height, setHeight] = useState(0);
  const { pathname } = useRouter();

  useEffect(() => {
    const handle = () => setHeight(window.pageYOffset);
    window?.addEventListener("scroll", handle);
  }, []);

  return (
    <header className={height > 100 || pathname !== "/" ? s.header + " " + s.active : s.header}>
      <div className={s.headerContainer}>
        <Navbar />
      </div>
    </header>
  );
};

export default Header;
