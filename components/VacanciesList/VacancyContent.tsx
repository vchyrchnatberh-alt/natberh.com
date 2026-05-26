import { FC } from "react";
import s from "./VacanciesList.module.scss";
import { useTranslation } from "next-i18next";
import { Description, Title } from "components/typography";
import Button from "components/buttons";


interface IProps {
  vacancyDesc: string;
  setIsApply: (arg0: boolean) => void;
}

const VacancyContent: FC<IProps> = ({ vacancyDesc, setIsApply }) => {
  const { t } = useTranslation();


  return (
          <div className={s.descriptionBox}>
            {vacancyDesc && <Description>{vacancyDesc}</Description>}
            <Button type="button" onClick={()=>{setIsApply(true)} }>{t("applyButton")}</Button>
          </div>
  );
};

export default VacancyContent;