import { Form, Input, Upload, Button } from "antd";
import s from "./AddRecruiter.module.scss";
import { CameraOutlined } from "@ant-design/icons";
import {
  useAddRecruiterMutation,
  useUpdateRecruiterMutation,
} from "redux/api/recruting";
import { FC, useEffect } from "react";
import {
  IEditRecruting,
  IRecruting,
} from "redux/api/recruting/recruting.types";

interface Props {
  handleCancel: VoidFunction;
  recruiterById: IRecruting;
  typeForm: string;
}

const AddRecruiter: FC<Props> = ({ handleCancel, recruiterById, typeForm }) => {
  const [form] = Form.useForm();
  console.log(recruiterById?._id);

  const [addRecruiter] = useAddRecruiterMutation();
  const [updateRecruiter] = useUpdateRecruiterMutation();

  const onReset = () => {
    form.resetFields();
  };

  useEffect(() => {
    onReset();
  });

  const onFinish = (e) => {
    console.log(e);
    const formData = new FormData();
    e?.photo?.map((f) => formData.append("photo", f?.originFileObj));
    formData.append("name", e?.name);
    formData.append("phoneNumber", e?.phoneNumber);
    formData.append("email", e?.email);
    formData.append("socialNetworks", e?.socialNetworks);
    const editedRecruiter: IEditRecruting = {
      id: recruiterById?._id,
      body: formData,
    };
    {
      typeForm === "editRecruter"
        ? updateRecruiter(editedRecruiter)
        : addRecruiter(formData);
    }
    onReset();
    handleCancel();
  };

  const normFile = (e: any) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  };
  return (
    <div className={s.blockAddRecruiter}>
      <Form
        layout="vertical"
        className={s.form}
        onFinish={onFinish}
        autoComplete="off"
        form={form}
        onReset={onReset}
      >
        <div className={s.blockForm}>
          <div className={s.blockImage}>
            <Form.Item
              name="photo"
              valuePropName="fileList"
              getValueFromEvent={normFile}
              className={s.itemUpload}
              rules={[{ required: true, message: "Загрузіть фото" }]}
            >
              <Upload
                className={s.upload}
                name="file"
                beforeUpload={() => false}
              >
                <CameraOutlined rev={null} className={s.cameraOutlined} />
                <p className={s.textUpload}>Додати фото</p>
              </Upload>
            </Form.Item>
          </div>
          <div className={s.blockFormItem}>
            <Form.Item
              className={s.item}
              label="Ім’я та прізвище"
              name="name"
              rules={[{ required: true, message: "Введіть Ім’я та прізвище" }]}
              initialValue={recruiterById?.name}
            >
              <Input className={s.input} />
            </Form.Item>
            <Form.Item
              className={s.item}
              name="phoneNumber"
              label="Номер телефону"
              rules={[
                {
                  required: true,
                  message: "Введіть номер телефону працівника",
                },
                { min: 10, max: 13 },
              ]}
              initialValue={
                recruiterById?.phoneNumber ? recruiterById?.phoneNumber : "+380"
              }
            >
              <Input className={s.input} required />
            </Form.Item>
            <Form.Item
              className={s.item}
              name="email"
              label="E-mail"
              initialValue={recruiterById?.email}
              rules={[
                { required: true, message: "Введіть E-mail" },
                { type: "email", message: "Введіть коректний E-mail" },
              ]}
            >
              <Input className={s.input} autoComplete="off" required />
            </Form.Item>

            <Form.Item
              className={s.item}
              name="socialNetworks"
              label="Соц.мережі"
              rules={[{ required: true, message: "Введіть Соц.мережі" }]}
            >
              <Input className={s.input} autoComplete="off" />
            </Form.Item>
          </div>
        </div>
        <Button type="primary" htmlType="submit" className={s.button}>
          Додати
        </Button>
      </Form>
    </div>
  );
};
export default AddRecruiter;
