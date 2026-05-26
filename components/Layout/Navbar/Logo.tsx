import Link from "next/link";
import { FC } from "react";

import s from "./Navbar.module.scss";

const Logo: FC = () => {
  return (
    <div className={s.logoMobile}>
      <Link href="/">
        <span className={s.logo}>natberh</span>
      </Link>
    </div>
  );
};

export default Logo;
