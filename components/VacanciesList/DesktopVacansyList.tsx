import { FC, useState } from "react";
import s from "./VacanciesList.module.scss";
import { useTranslation } from "next-i18next";
import { Title } from "components/typography";
import { useAppSelector } from "redux/hooks";
import { selectCredentials } from "redux/features/authSlice";
import SharedModal from "components/SharedModal";
import { IVacancy } from "redux/api/vacancyApi/vacancyApi.types";
import { VacanciesAddForm } from "components/Form/VacanciesForm";
import { DesktopVacancies } from "./DesktopVacancies";
import ApplyForm from "components/Form/ApplyForm";
import VacancyContent from "./VacancyContent";


interface IProps {
  vacancies: IVacancy[] | undefined;
  isDesktop: boolean;
}

const DesktopVacanciesList: FC<IProps> = ({ vacancies, isDesktop }) => {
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
        <div className={s.left}>
          <div
            onClick={() => toggleContent(desc, position)}
            className={
              vacancyDesc !== desc ? s.listItem : s.listItem + " " + s.active
            }
          >
            <p>{t("Practice&Internship")}</p>
          </div>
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
            <DesktopVacancies
              vacancies={vacancies}
              toggleContent={toggleContent}
              vacancyDesc={vacancyDesc}
              setVacancyDesc={setVacancyDesc}
              isDesktop={isDesktop}
              showContent={showContent}
              isApply={isApply}
              setIsApply={setIsApply}
            />
          )}
        </div>
        {showContent && !isApply && (
          <VacancyContent vacancyDesc={vacancyDesc} setIsApply={setIsApply} />
        )}
        {isApply && <ApplyForm vacancyTitle={vacancyTitle} />}
      </div>
    </>
  );
};

export default DesktopVacanciesList;
