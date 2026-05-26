import { FC, useEffect, useState } from "react";

import s from "./Technology.module.scss";
import { useTranslation } from "next-i18next";
import TechCanvas from "components/Canvases/TechnologyCanvas/TechCanvas";
import LogosIsland from "components/LogosIsland";
import { Description, Title } from "components/typography";
import { useMediaQuery } from "react-responsive";



const Technology: FC = () => {
  const { t } = useTranslation()

  const [isDesktop, setIsDesktop] = useState(false)
  const mediaQuery = useMediaQuery({ query: "(min-width: 1024px)" })
    
  useEffect(() => {
    setIsDesktop(mediaQuery)
  }, [mediaQuery])


  return (
    <div className={s.container}>
      <div className={s.text}>
        <Title tag="h2">{t('technologyTitle')}</Title>
        <Description>{t('technologyText')}</Description>
      </div>

      {isDesktop ? <TechCanvas width={445} height={500} /> :
      <LogosIsland />}
    </div>
  )

};

export default Technology;
