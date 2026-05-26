import s from "./RecrutingBlock.module.scss";
import { Modal } from "antd";
import Button from "components/buttons/Button";
import AddRecruiter from "components/Form/AddRecruiter";
import SharedModal from "components/SharedModal";
import { useState } from "react";
import RecrutingList from "./RecrutingList/RecrutingList";
import {
  useGetRecruiterByIdQuery,
  useGetRecruitersQuery,
} from "redux/api/recruting";
import { useAppSelector } from "hooks/reduxHooks";
import { selectCredentials } from "redux/features/authSlice";
import { useTranslation } from "next-i18next";

const RecrutingBlock = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentId, setCurrentId] = useState(0);
  const [typeForm, setTypeForm] = useState("");
  const { t } = useTranslation();

  // const { data: recruiterById } = useGetRecruiterByIdQuery(currentId);
  // console.log(recruiterById);

  // const { data } = useGetRecruitersQuery();
  const data = [
    {
      _id: 1,
      name: t("recruterVictoriiaVit"),
      phoneNumber: "+380671922515",
      email: "vikavitchenko58@gmail.com",
      linkedin: "https://www.linkedin.com/in/viktoriya-vitchenko-44a279142/",
      telegram: "@natberh_tech",
      djinni: "www.djinni.com",
      dou: "www.dou.com",
      photo: "/recruters/vikaVitchenko.jpeg",
    },
  ];

  const { isLogged } = useAppSelector(selectCredentials);

  const onEditRecruting = (id: number) => {
    setCurrentId(id);
    setIsModalOpen(true);
    setTypeForm("editRecruter");
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  return (
    <div className={s.blockRecruting}>
      <div className={s.blockText}>
        <h1 className={s.title}>{t("recruteringTitle")}</h1>
        <p className={s.text}>{t("recruteringDesc")}</p>
      </div>
      {data && <RecrutingList data={data} onEditRecruting={onEditRecruting} />}
      {/* {isLogged && (
        <Button type="button" onClick={() => setIsModalOpen(true)}>
          Додати рекрутера
        </Button>
      )} */}
      {/* {isModalOpen && (
        <SharedModalx
          open={isModalOpen}
          handleCancel={handleCancel}
          title={"Додати рекрутера"}
          width={786}
        >
          {recruiterById && (
            <AddRecruiter
              handleCancel={handleCancel}
              recruiterById={recruiterById}
              typeForm={typeForm}
            />
          )}
        </SharedModalx>
      )} */}
    </div>
  );
};
export default RecrutingBlock;
