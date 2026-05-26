import { FC, useEffect, useState} from "react";
import { IVacancy } from "redux/api/vacancyApi/vacancyApi.types";
import { useMediaQuery } from "react-responsive";
import DesktopVacanciesList from "./DesktopVacansyList";
import NonDesktopVacanciesList from "./NonDesktopVacancyList";


interface IProps {
  vacancies: IVacancy[] | undefined;
}

const VacanciesList: FC<IProps> = ({ vacancies }) => {
  const [isDesktop, setIsDesktop] = useState(false)
  const mediaQuery = useMediaQuery({ query: "(min-width: 1024px)" })
    
  useEffect(() => {
    setIsDesktop(mediaQuery)
  }, [mediaQuery])

  return (
    <>
      {isDesktop ? (
        <DesktopVacanciesList isDesktop={isDesktop} vacancies={vacancies} />
      ) : (
        <NonDesktopVacanciesList isDesktop={isDesktop} vacancies={vacancies}/>
      )}
    </>
  );
};

export default VacanciesList;
