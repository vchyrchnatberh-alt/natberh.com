import { FC, useEffect } from "react";
import s from "./Vacancies.module.scss";
import { Form, Input, message } from "antd";
import { useTranslation } from "next-i18next";
import { validateField } from "utils/validators";
import { useAddVacancyMutation } from "redux/api/vacancyApi";
import { IAddVacancy } from "redux/api/vacancyApi/vacancyApi.types";



interface Props {
    handleCancel: VoidFunction;
  }

export const VacanciesAddForm: FC<Props> = ({handleCancel}) => {
const { TextArea } = Input;
  const { t } = useTranslation();
  const [form] = Form.useForm();

  const [addVacancy] = useAddVacancyMutation();

  const onReset = () => {
    form.resetFields();
  };

//   useEffect(() => {
//     onReset();
//   });

  const onAddFinish = async (data: IAddVacancy) => {
    console.log(data);
    await addVacancy(data)
    .unwrap()
    .then(() =>  message.success(t("AddVacancySuccessMessage")))
    .catch(error => {
      console.log(error)
      message.error(t("AuthErrorMessage"))
    });
    // onReset();
    handleCancel();
  };


  return (
        <Form
          form={form}
          layout="vertical"
          onFinish={onAddFinish}
          className={s.form}
        >
          <Form.Item
            label={t("vacancyFormTitle")}
            name="title"
            rules={validateField("vacancyFormTitle")}
            className={s.formItem}
          >
            <Input className={s.input} />
          </Form.Item>
          <Form.Item
            label={t("vacancyFormDesc")}
            name="description"
            rules={validateField("vacancyFormDesc")}
            className={s.formItem}
          >
            <TextArea className={s.textarea} rows={10} />
          </Form.Item>
          <Form.Item className={s.formItem}>
            <button type="submit">{t("vacancyFormButton")}</button>
          </Form.Item>
        </Form>
  );
};
