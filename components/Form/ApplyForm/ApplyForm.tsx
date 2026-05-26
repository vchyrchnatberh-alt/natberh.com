import s from "./ApplyFormStyle.module.scss";
import { Form, Input, message, Upload, UploadFile } from "antd";
import { useTranslation } from "next-i18next";
import { validateField } from "utils/validators";
import { PaperClipOutlined } from "@ant-design/icons";
import Button from "components/buttons";
import { IAppliedForm } from "redux/api/contactApi/contact.type";
import { useState } from "react";
import { useSendAppliedFormMutation } from "redux/api/contactApi";

const ApplyForm = ({ vacancyTitle }) => {
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const [uploading, setUploading] = useState(false);
  const [sendAppliedForm] = useSendAppliedFormMutation();

  // useEffect(() => {
  //   clearErrors();
  // }, [locale, pathname, clearErrors]);

  const onReset = () => {
    form.resetFields();
  };

  const handleUploadChange = async (info) => {
    if (info.file.status === "uploading") {
      setUploading(true);
      return;
    }

    if (info.file.status === "done") {
      setUploading(false);
    }
  };

  const normFile = (e: any) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  };

  const onSubmit = async (data: IAppliedForm) => { 
    const files = data.attachment.map((f) => {
      return { 
        filename: f.name,
         filetype: f.type,
         fileName: `${new Date().getTime().toString().slice(0, 8)}${f.name}`,
         uid: f.uid,
         };
    });
  
    await sendAppliedForm({
      ...data,
      position: vacancyTitle,
      files
    })
      .unwrap()
      .then(() => message.success(t("sendedLetterMessage")))
      .catch((error) => {
        console.log(error);
        message.error(t("sendedLetterMessageError"));
      });
    onReset();
  };

  return (
    <div className={s.container}>
      <div className={s.formBox}>
        <Form
          form={form}
          layout="vertical"
          onFinish={onSubmit}
          className={s.form}
          initialValues={{ remember: true }}
        >
          <Form.Item
            label={t("ApplyFormName")}
            name="name"
            rules={validateField("applyYourName")}
            className={s.formItem}
          >
            <Input className={s.input} placeholder="Your name" />
          </Form.Item>
          <Form.Item
            label={t("ApplyFormContact")}
            name="contact"
            rules={validateField("applyFormContact")}
            className={s.formItem}
          >
            <Input className={s.input} placeholder="Email, phone number" />
          </Form.Item>
          <Form.Item
            label={t("ApplyFormResidence")}
            name="residence"
            rules={validateField("applyFormResidence")}
            className={s.formItem}
          >
            <Input className={s.input} placeholder="Ukraine, Zhytomyr" />
          </Form.Item>
          <Form.Item
            label={t("ApplyFormFiles")}
            name="attachment"
            valuePropName="fileList"
            getValueFromEvent={normFile}
            rules={validateField("applyFormFile")}
            className={s.formItem}
          >
            <Upload
              action="/api/upload"
              name="attachment"
              onChange={handleUploadChange}
              multiple
              className={s.upload}
            >
              <div className={s.uploadBtn}>
                <p>Drop files here</p> <PaperClipOutlined rev={null}/>
              </div>
            </Upload>
          </Form.Item>
          <Form.Item className={s.formItem}>
            <Button type="submit">Send</Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default ApplyForm;

