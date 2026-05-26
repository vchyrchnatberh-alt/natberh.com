import { FC, useState } from "react";
import s from "./VacanciesList.module.scss";
import { useTranslation } from "next-i18next";
import { Description, Title } from "components/typography";
import Button from "components/buttons";
import { useAppSelector } from "redux/hooks";
import { selectCredentials } from "redux/features/authSlice";
import SharedModal from "components/SharedModal";
import { IVacancy } from "redux/api/vacancyApi/vacancyApi.types";
import { VacanciesAddForm } from "components/Form/VacanciesForm";
import ApplyForm from "components/Form/ApplyForm";
import VacancyContent from "./VacancyContent";
import { Collapse } from "antd";
import { NonDesktopVacancies } from "./NonDesktopVacancies";

const { Panel } = Collapse;

interface IProps {
    vacancies: IVacancy[] | undefined;
  isDesktop: boolean;
}

const NonDesktopVacanciesList: FC<IProps> = ({ vacancies, isDesktop }) => {
  const { isLogged } = useAppSelector(selectCredentials);
  const { t } = useTranslation();
  const [showContent, setShowContent] = useState(true);
  const [isApply, setIsApply] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const desc = t("vacanciesDesc");
  const position = t("Practice&Internship");
  const [vacancyDesc, setVacancyDesc] = useState(desc);
  const [vacancyTitle, setVacancyTitle] = useState(position);


  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const toggleContent = (text: string, pos: string) => {
    setShowContent(true);
    setIsApply(false);
    setVacancyDesc(text);
    setVacancyTitle(pos);
  };

  return (
    <>
      <div className={s.container}>
     
<Collapse accordion onChange={() => toggleContent(desc, position)} className={s.collapse} bordered={false}>
    <Panel header={t("Practice&Internship")} key="1" showArrow={false} style = {{border: 'none'}} >
             {!isApply ? <VacancyContent
                  vacancyDesc={vacancyDesc}
                  setIsApply={setIsApply}
                /> : <ApplyForm vacancyTitle={vacancyTitle} />}
              
    </Panel>
    </Collapse>
          <div className={s.subtitleBox}>
            <Title tag="h2">{t("vacanciesSubtitle")}</Title>
            {isLogged && (
              <button
                className={s.addButton}
                type="button"
                onClick={() => setIsModalOpen(true)}
              >
                + Add
              </button>
            )}
            {isModalOpen && (
              <SharedModal
                open={isModalOpen}
                handleCancel={handleCancel}
                title={t("vacancyModalTitle")}
                width={582}
              >
                <VacanciesAddForm handleCancel={handleCancel} />
              </SharedModal>
            )}
          </div>
          {vacancies && (
            <NonDesktopVacancies
              vacancies={vacancies}
              toggleContent={toggleContent}
              vacancyDesc={vacancyDesc}
              setVacancyDesc={setVacancyDesc}
              isDesktop={isDesktop}
              showContent={showContent}
            isApply={isApply}
            setIsApply={setIsApply}
            vacancyTitle={vacancyTitle}
            />
          )}
      </div>
    </>
  );
};

export default NonDesktopVacanciesList;