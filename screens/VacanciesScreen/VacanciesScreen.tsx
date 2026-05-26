import { FC } from "react";
import s from "./VacanciesScreen.module.scss";
import { useTranslation } from "next-i18next";
import { Description, Title } from "components/typography";
import VacanciesList from "components/VacanciesList";
import { useGetAllVacanciesQuery } from "redux/api/vacancyApi";



const VacanciesScreen: FC = () => {
  const { t } = useTranslation();
  const { data: vacancies, isLoading, isFetching } = useGetAllVacanciesQuery();

  return (
    <div className={s.container}>
      <div className={s.text}>
        <Title tag="h1">{t('vacanciesTitle')}</Title>
        <Description>{t('vacanciesText')}</Description>
      </div>
    <VacanciesList vacancies={vacancies} />
    </div>
  )
};

export default VacanciesScreen;