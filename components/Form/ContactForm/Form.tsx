import Button from "components/buttons";
import React, { useEffect, useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import s from "./style.module.scss";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAppDispatch, useAppSelector } from "hooks/reduxHooks";
import NameIcon from "assets/svgs/NameIcons/NameIcon";
import InputEmailIcon from "assets/svgs/InputEmailIcons/InputEmailIcon";
import PhoneNumberIcon from "assets/svgs/PhoneNumberIcons/PhoneNumberIcon";
import BudgetIcon from "assets/svgs/BudgetIcons/BudgetIcon";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/material.css";
import InputEmailIconRed from "assets/svgs/InputEmailIcons/InputEmailIconRed";
import BudgetIconRed from "assets/svgs/BudgetIcons/BudgetIconRed";
import PhoneNumberIconRed from "assets/svgs/PhoneNumberIcons/PhoneNumberIconRed";
import NameIconRed from "assets/svgs/NameIcons/NameIconRed";
import { useTranslation } from "next-i18next";
import Checkboxes from "components/Checkboxes/Checkboxes";
import { resetCheckboxState } from "redux/features/checkboxesSlice";
import { useSendEmailMutation } from "redux/api/contactApi";
import { toast } from "react-toastify";
import { useRouter } from "next/router";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useCreateValidationSchema } from "./Schema";

interface Props {
  name: string;
  email: string;
  phoneNumber: string;
  budget: number;
  description: string;
  aboutProject: any;
}

const Form = () => {
  const { t } = useTranslation();
  const { locale, pathname } = useRouter();
  const [sendEmail] = useSendEmailMutation();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const dispatch = useAppDispatch();

  const validationSchema = useCreateValidationSchema(locale);

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    reset,
    setValue,
    clearErrors,
  } = useForm<Props>({
    resolver: yupResolver(validationSchema),
  });

  useEffect(() => {
    clearErrors();
  }, [locale, pathname, clearErrors]);

  const { value } = useAppSelector((state) => state.check);
  const isProjectChecked = value.some((item) => item.isChecked);

  const handleTextInputChange = (
    fieldName: keyof Props,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    clearErrors(fieldName);
    setValue(fieldName, e.target.value, { shouldValidate: true });
  };

  const handlePhoneInputChange = (value: string) => {
    clearErrors("phoneNumber");
    setValue("phoneNumber", value, { shouldValidate: true });
  };

  const handleTextareaChange = (
    fieldName: keyof Props,
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    clearErrors(fieldName);
    setValue(fieldName, e.target.value, { shouldValidate: true });
  };

  const onSubmit: SubmitHandler<Props> = async (data) => {
    const selectedProject = value.find((v) => v.isChecked);

    if (!selectedProject) {
      setFormSubmitted(true);
      return;
    }

    const output = {
      ...data,
      aboutProject: selectedProject.name,
    };

    await sendEmail(JSON.stringify(output))
      .unwrap()
      .then(() => {
        toast.success(t("sendedLetterMessage"));
        dispatch(resetCheckboxState());
      })
      .catch((error) => {
        console.log(error);
        toast.error(t("sendedLetterMessageError"));
      });
    reset();
    setFormSubmitted(false);
  };

  return (
    <AnimationOnScroll
      animateIn={s.fromAnimation}
      duration={1}
      animateOnce={true}
      offset={0}
      initiallyVisible={true}
    >
      <div className={s.container}>
        <div className={s.fields}>
          <h4 className={s.subtitle}>{t("yourContacts")}</h4>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div>
              <div className={s.inputGroup}>
                <div className={s.inputDiv}>
                  <input
                    {...register("name")}
                    placeholder={t("namePH").toString()}
                    style={errors.name && { borderBottom: "2px solid #EB5757" }}
                    onChange={(e) => handleTextInputChange("name", e)}
                  />
                  {errors.name ? (
                    <NameIconRed className={s.inputIcon} />
                  ) : (
                    <NameIcon className={s.inputIcon} />
                  )}
                  <p className={s.errorName}>{errors.name?.message}</p>
                </div>

                <div className={s.inputDiv}>
                  <input
                    {...register("email")}
                    placeholder={t("emailPH").toString()}
                    style={
                      errors.email && { borderBottom: "2px solid #EB5757" }
                    }
                    onChange={(e) => handleTextInputChange("email", e)}
                  />
                  {errors.email ? (
                    <InputEmailIconRed className={s.inputIcon} />
                  ) : (
                    <InputEmailIcon className={s.inputIcon} />
                  )}
                  <p className={s.error}>{errors.email?.message}</p>
                </div>
              </div>
              <div className={s.inputGroup}>
                <div className={s.inputDiv}>
                  <div className={s.pInput}>
                    <Controller
                      control={control}
                      name="phoneNumber"
                      rules={{ required: true }}
                      render={({ field: { ref, ...field } }) => (
                        <PhoneInput
                          {...field}
                          inputProps={{
                            ref,
                            required: true,
                          }}
                          country={"ua"}
                          specialLabel={""}
                          inputClass={s.phoneInput}
                          dropdownClass={s.dropDown}
                          buttonClass={s.dropDownButton}
                          containerClass={s.phoneInputContainer}
                          inputStyle={
                            errors.phoneNumber && {
                              borderBottom: "2px solid #EB5757",
                            }
                          }
                          onChange={(value) => handlePhoneInputChange(value)}
                        />
                      )}
                    />
                    {errors.phoneNumber ? (
                      <PhoneNumberIconRed className={s.inputIcon} />
                    ) : (
                      <PhoneNumberIcon className={s.inputIcon} />
                    )}
                  </div>
                  <p className={s.error}>{errors.phoneNumber?.message}</p>
                </div>

                <div className={s.inputDiv}>
                  <input
                    {...register("budget")}
                    placeholder={t("yourBudgetPH").toString()}
                    style={
                      errors.budget && { borderBottom: "2px solid #EB5757" }
                    }
                    onChange={(e) => handleTextInputChange("budget", e)}
                  />
                  {errors.budget ? (
                    <BudgetIconRed className={s.inputIcon} />
                  ) : (
                    <BudgetIcon className={s.inputIcon} />
                  )}
                  <p className={s.error}>{errors.budget?.message}</p>
                </div>
              </div>
            </div>
            <div className={s.checkboxes}>
              <h4 className={s.subtitle}>{t("aboutYourProject")}</h4>
              <Checkboxes />
              {formSubmitted && !isProjectChecked && (
                <p className={s.error}>{t("selectProject")}</p>
              )}
            </div>

            <div className={s.butt}>
              <textarea
                {...register("description")}
                placeholder={t("projectDescriptionPH").toString()}
                rows={1}
                onChange={(e) => handleTextareaChange("description", e)}
              />
              {errors.description && (
                <p className={s.error}>{errors.description.message}</p>
              )}
              <Button type="submit" onClick={() => setFormSubmitted(true)}>
                {t("sendMessageButton")}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </AnimationOnScroll>
  );
};

export default Form;
