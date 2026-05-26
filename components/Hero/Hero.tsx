import { useRouter } from "next/router";
import { Description, Title } from "components/typography";
import AnimatedLogo from "../AnimatedLogo";
import Button from "../buttons/Button";
import s from "./style.module.scss";
import "animate.css/animate.min.css";
import { useTranslation } from "next-i18next";
import { useState, useEffect } from "react";

const Hero = () => {
  const router = useRouter();
  const { t } = useTranslation();

  const [contentLoaded, setContentLoaded] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setContentLoaded(true);
    };

    loadData();
  }, []);

  return (
    <>
      {!contentLoaded && (
        <div className={s.preloader}>
          <AnimatedLogo shadow={false} />
        </div>
      )}
      <div className={s.background}>
        {contentLoaded && (
          <div className={s.container}>
            <div className={s.info}>
              <div className={s.text}>
                <div>
                  <Title tag="h1">{t("heroTitle")}</Title>
                  <Description>{t("heroText")}</Description>
                </div>
                <div className={s.button}>
                  <Button
                    onClick={() => router.push("/contacts")}
                    type="button"
                  >
                    {t("getStarted")}
                  </Button>
                </div>
              </div>
            </div>
            <div className={s.logo}>
              <AnimatedLogo shadow={true} />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Hero;
