import { FC, useEffect } from "react";
import s from "./Vacancies.module.scss";
import { useAppDispatch, useAppSelector } from "hooks/reduxHooks";
import { Form, Input, message } from "antd";
import { useTranslation } from "next-i18next";
import { validateField } from "utils/validators";
import {
  useGetVacancyByIdQuery,
  useUpdateVacancyMutation,
} from "redux/api/vacancyApi";
import {
  IAddVacancy,
  IEditVacancy,
} from "redux/api/vacancyApi/vacancyApi.types";

interface Props {
  id: number;
  handleCancel: VoidFunction;
  setVacancyDesc: (arg0: string) => void;
}

export const VacanciesEditForm: FC<Props> = ({ id, handleCancel, setVacancyDesc }) => {
  const { TextArea } = Input;
  const { t } = useTranslation();
  const [form] = Form.useForm();

  const { data: vacancy } = useGetVacancyByIdQuery(id);
  const [updateVacancy] = useUpdateVacancyMutation();

  const onReset = () => {
    form.resetFields();
  };

  useEffect(() => {
    onReset();
  });

  const onEditFinish = async (data: IAddVacancy) => {
    const editedVacancy: IEditVacancy = {
      id,
      body: data,
    };
    console.log(data);
    await updateVacancy(editedVacancy)
      .unwrap()
      .then(() => message.success(t("EditVacancySuccessMessage")))
      .catch((error) => {
        console.log(error);
        message.error(t("AuthErrorMessage"));
      });
    setVacancyDesc(data.description);
    handleCancel();
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onEditFinish}
      className={s.form}
    >
      <Form.Item
        label={t("vacancyFormTitle")}
        name="title"
        rules={validateField("vacancyFormTitle")}
        className={s.formItem}
        initialValue={vacancy?.title}
      >
        <Input className={s.input} />
      </Form.Item>
      <Form.Item
        label={t("vacancyFormDesc")}
        name="description"
        rules={validateField("vacancyFormDesc")}
        className={s.formItem}
        initialValue={vacancy?.description}
      >
        <TextArea className={s.textarea} rows={10} />
      </Form.Item>
      <Form.Item className={s.formItem}>
        <button type="submit">{t("vacancyFormEditButton")}</button>
      </Form.Item>
    </Form>
  );
};


