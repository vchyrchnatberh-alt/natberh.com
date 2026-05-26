import { FC, ReactNode } from "react";

import Header from "./Header";
import Footer from "./Footer";
import ContactUs from "./ContactUs";
import { useRouter } from "next/router";
import s from "./Layout.module.scss";

interface LayoutProps {
  children: ReactNode;
}

const Layout: FC<LayoutProps> = ({ children }) => {
  const { pathname } = useRouter();
  return (
    <>
      {pathname !== "/auth/login" && <Header />}
      <div>{children}</div>
      <div className={s.containerBack}>
        {pathname !== "/cooperation/recruting" &&
          pathname !== "/cooperation" &&
          pathname !== "/cooperation/vacancies" &&
          pathname !== "/auth/login" && 
          pathname !== "/partners" && <ContactUs />}
        {pathname !== "/auth/login" && <Footer />}

      </div>
    </>
  );
};

export default Layout;
