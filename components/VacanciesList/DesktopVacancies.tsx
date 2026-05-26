import { FC, useState } from "react";
import s from "./VacanciesList.module.scss";
import { useTranslation } from "next-i18next";
import { useAppSelector } from "redux/hooks";
import { selectCredentials } from "redux/features/authSlice";
import SharedModal from "components/SharedModal";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { IVacancy } from "redux/api/vacancyApi/vacancyApi.types";
import { useDeleteVacancyMutation } from "redux/api/vacancyApi";
import { VacanciesEditForm } from "components/Form/VacanciesForm";
import VacancyContent from "./VacancyContent";

interface IProps {
  vacancies: IVacancy[] | undefined;
  vacancyDesc: string;
  toggleContent: (arg0: string, arg1: string) => void;
  setVacancyDesc: (arg0: string) => void;
  setIsApply: (arg0: boolean) => void;
  showContent: boolean;
  isApply: boolean;
  isDesktop: boolean;
}

export const DesktopVacancies: FC<IProps> = ({
  vacancies,
  toggleContent,
  vacancyDesc,
  setVacancyDesc,
  isDesktop,
  showContent,
  isApply,
  setIsApply,
}) => {
  const { isLogged } = useAppSelector(selectCredentials);
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [deleteVacancy] = useDeleteVacancyMutation();

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      {vacancies && (
        <ul>
          {vacancies.map(({ _id, title, description }) => (
            <li
              key={_id}
              onClick={() => toggleContent(description, title)}
              className={s.item}
            >
              <div className={
                vacancyDesc !== description
                  ? s.listItem
                  : s.listItem + " " + s.active
              }>
              {title}
              {isLogged && (
                <div className={s.buttonBox}>
                  <button
                    className={s.addButton}
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                  >
                    <EditOutlined rev={null}/>
                  </button>
                  {isModalOpen && (
                    <SharedModal
                      open={isModalOpen}
                      handleCancel={handleCancel}
                      title={t("vacancyModalTitle")}
                      width={582}
                    >
                      <VacanciesEditForm
                        handleCancel={handleCancel}
                        id={_id}
                        setVacancyDesc={setVacancyDesc}
                      />
                    </SharedModal>
                  )}
                  <button
                    className={s.addButton}
                    type="button"
                    onClick={() => {
                      deleteVacancy(_id);
                      setVacancyDesc("");
                    }}
                  >
                    <DeleteOutlined rev={null}/>
                  </button>
                </div>
              )}
              </div>
              {!isDesktop && showContent && !isApply && (
                <VacancyContent key={_id}
                  vacancyDesc={vacancyDesc}
                  setIsApply={setIsApply}
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
};
