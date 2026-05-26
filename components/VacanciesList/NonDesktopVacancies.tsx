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
import { Col, Collapse, Row, Typography } from "antd";
import ApplyForm from "components/Form/ApplyForm";

const { Panel } = Collapse;

interface IProps {
  vacancies: IVacancy[] | undefined;
  vacancyDesc: string;
  toggleContent: (arg0: string, arg1: string) => void;
  setVacancyDesc: (arg0: string) => void;
  setIsApply: (arg0: boolean) => void;
  showContent: boolean;
  isApply: boolean;
  isDesktop: boolean;
  vacancyTitle: string;
}

export const NonDesktopVacancies: FC<IProps> = ({
  vacancies,
  toggleContent,
  vacancyDesc,
  setVacancyDesc,
  isDesktop,
  showContent,
  isApply,
  setIsApply,
  vacancyTitle,
}) => {
  const { isLogged } = useAppSelector(selectCredentials);
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
//   const [activeKey, setActiveKey] = useState(0);

  const [deleteVacancy] = useDeleteVacancyMutation();

  const handleCancel = () => {
    setIsModalOpen(false);
  };

//   const panelHeader = (
//     <React.Fragment>
//       <Row onClick={event => event.stopPropagation()}><Col><Typography.Text>Header</Typography.Text></Col></Row>
//       <Button>Expand</Button>
//     </React.Fragment>
//   ) =  (
//     <div className={s.buttonBox} onClick={(e) => e.stopPropagation()}>
//       <button
//         className={s.addButton}
//         type="button"
//         onClick={(e) => {
//           console.log(e);
//           setIsModalOpen(true);
//         }}
//       >
//         <EditOutlined />
//       </button>
//       {isModalOpen && (
//         <SharedModal
//           open={isModalOpen}
//           handleCancel={handleCancel}
//           title={t("vacancyModalTitle")}
//           width={582}
//         >
//           <VacanciesEditForm
//             handleCancel={handleCancel}
//             id={_id}
//             setVacancyDesc={setVacancyDesc}
//           />
//         </SharedModal>
//       )}
//       <button
//         className={s.addButton}
//         type="button"
//         onClick={(e) => {
//           // e.stopPropagation();
//           deleteVacancy(_id);
//           setVacancyDesc("");
//         }}
//       >
//         <DeleteOutlined />
//       </button>
//     </div>
//   );


  return (
    <>
      {vacancies && (
        // <ul>
        //   {vacancies.map(({ _id, title, description }) => (
        //     <li key={_id}>
              <Collapse
                accordion
                className={s.collapse}
                bordered={false}
            //  onChange={()=> setActiveKey(_id)}
             activeKey={vacancies.map(v => v._id)}
              >
                  {vacancies.map(({ _id, title, description }) => (
                <Panel
           
                  header={<>
                    <Row onClick={event => event.preventDefault()}><Col><Typography.Text>{title}</Typography.Text></Col></Row>
                    <div className={s.buttonBox} >
                  <button
                    className={s.addButton}
                    type="button"
                    onClick={() => {
                        // setActiveKey(activeKey)
                      setIsModalOpen(true);
                    }}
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
                    onClick={(e) => {
                      // e.stopPropagation();
                      deleteVacancy(_id);
                      setVacancyDesc("");
                    }}
                  >
                    <DeleteOutlined rev={null}/>
                  </button>
                </div>
                  </>}
                  key={_id}
                  showArrow={false}
                  style={{ border: "none" }}
                  
                //   extra={ 
                //   <div className={s.buttonBox}>
                //   <button
                //     className={s.addButton}
                //     type="button"
                //     onClick={(e) => {
                //         setActiveKey(activeKey)
                //       setIsModalOpen(true);
                //     }}
                //   >
                //     <EditOutlined />
                //   </button>
                //   {isModalOpen && (
                //     <SharedModal
                //       open={isModalOpen}
                //       handleCancel={handleCancel}
                //       title={t("vacancyModalTitle")}
                //       width={582}
                //     >
                //       <VacanciesEditForm
                //         handleCancel={handleCancel}
                //         id={activeKey}
                //         setVacancyDesc={setVacancyDesc}
                //       />
                //     </SharedModal>
                //   )}
                //   <button
                //     className={s.addButton}
                //     type="button"
                //     onClick={(e) => {
                //       // e.stopPropagation();
                //       deleteVacancy(_id);
                //       setVacancyDesc("");
                //     }}
                //   >
                //     <DeleteOutlined />
                //   </button>
                // </div>
                // }
                >
                  {!isApply ? (
                    <VacancyContent
                      vacancyDesc={description}
                      setIsApply={setIsApply}
                    />
                  ) : (
                    <ApplyForm vacancyTitle={vacancyTitle} />
                  )}
                </Panel>))}
              </Collapse>
        //     </li>
        //   ))}
        // </ul>
      )}
    </>
  );
};
