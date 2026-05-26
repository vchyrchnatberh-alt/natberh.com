import s from "./LoginFormStyle.module.scss";
import { useAppDispatch} from "hooks/reduxHooks";
import { Form, Input, message } from "antd";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { useLoginMutation } from "redux/api/authApi";
import { validateField } from "utils/validators";
import { setCredentials } from "redux/features/authSlice";
import { ILoginValues } from "redux/api/authApi/authApi.types";



const LoginForm = () => {
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const { locale, pathname } = useRouter();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [login, { isLoading: loginLoading }] = useLoginMutation();

  // useEffect(() => {
  //   clearErrors();
  // }, [locale, pathname, clearErrors]);

  const onSubmit = async (data: ILoginValues) => {
    console.log(data);
    await login(data)
    .unwrap()
    .then(response => {
      dispatch(
        setCredentials({
          user: { email: data.email },
          token: response?.token,
          isLogged: true,
        })
      );
    })
    .then(() => router.push('/cooperation/vacancies'))
    .then(() =>  message.success(t("AuthSuccessMessage")))
    .catch(error => {
      console.log(error);
      router.push('/')
      message.error(t("AuthErrorMessage"))
    })
  };

  return (
    <div className={s.container}>
      <div className={s.formBox}>
        <h4 className={s.subtitle}>NATBERH</h4>
        <Form
          form={form}
          layout="vertical"
          onFinish={onSubmit}
          className={s.form}
          initialValues={{ remember: true }}
        >
          <Form.Item
            label="Email"
            name="email"
            rules={validateField("email")}
            className={s.formItem}
          >
            <Input className={s.input} />
          </Form.Item>
          <Form.Item
            label={t("passwordPH").toString()}
            name="password"
            rules={validateField("passwordLogin")}
            className={s.formItem}
          >
            <Input.Password className={s.input} />
          </Form.Item>
          <Form.Item className={s.formItem}>
            <button type="submit">{t("AuthButton")}</button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default LoginForm;
