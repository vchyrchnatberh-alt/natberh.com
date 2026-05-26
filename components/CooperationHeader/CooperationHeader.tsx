import { useAppDispatch, useAppSelector } from "hooks/reduxHooks";
import Link from "next/link";
import { useRouter } from "next/router";
import { FC } from "react";
import { useTranslation } from "next-i18next";
import { selectCredentials, unSetCredentials } from "redux/features/authSlice";
import s from "./CooperationHeader.module.scss";
import { message } from "antd";
import { useLogoutMutation } from "redux/api/authApi";

const CooperationHeader: FC = () => {
  const { isLogged } = useAppSelector(selectCredentials);
  const dispatch = useAppDispatch();
  const { pathname } = useRouter();
  const { t } = useTranslation();

  const [logout] = useLogoutMutation();

  const onLogout = async () => {
    await logout()
      .unwrap()
      .then(() => {
        dispatch(unSetCredentials());
        message.success(t("LogoutSuccessMessage"));
      })
      // .then(() => push(AppRoutes.HOME))
      .catch((e) =>
        message.error(t("LogoutErrorMessage"))
      );
  };

  return (
    <div>
      <div className={s.blockCooperation}>
        <h1 className={s.title}>{t("cooperation")}</h1>
      </div>
      {/* <nav >
        <div className={s.blockButtons}>
        <div>
          <Link
            href={"/cooperation/vacancies"}
            className={
              pathname === "/cooperation/vacancies"
                ? s.buttonVacancies + " " + s.active
                : s.buttonVacancies
            }
          >
            {t("vacancies")}
          </Link>
          <Link
            href={"/cooperation/recruting"}
            className={
              pathname === "/cooperation/recruting"
                ? s.buttonRecruting + " " + s.active
                : s.buttonRecruting
            }
          >
            {t("recruting")}
          </Link>
        </div>
        <div>
          {isLogged ? (
            <button
            className={
              isLogged ? s.buttonLogin + " " + s.active : s.buttonLogin
            }
            onClick={() => onLogout()}
          >
            {t("logout")}
          </button>
          ) : (
            <Link
            href={"/auth/login"}
            className={s.linkLogin}
          >
            {t("login")}
          </Link>
          )}
        </div>
        </div>
      </nav> */}
    </div>
  );
};
export default CooperationHeader;
