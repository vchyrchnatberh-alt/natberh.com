import { Router } from "next/router";
import { useTranslation } from "react-i18next";
import * as yup from "yup";

export const useCreateValidationSchema = (locale: String | undefined) => {
  const { t } = useTranslation();

  return yup.object().shape({
    name: yup
      .string()
      .test(
        "no-consecutive-spaces",
        t("noConsecutiveSpaces").toString(),
        (value) => {
          const trimmedValue = value?.trim();
          return trimmedValue ? !/\s{2,}/.test(trimmedValue) : true;
        }
      )
      .test("no-digits", t("noDigits").toString(), (value) =>
        value ? !/\d/.test(value) : true
      )
      .test(
        "no-special-characters",
        t("noSpecialCharacters").toString(),
        (value) => (value ? !/[*/<>!%@#$^&—.]/.test(value) : true)
      )
      .test(
        "capitalized-words",
        t("validNameFieldError").toString(),
        (value) => {
          if (!value) return true;

          const words = value.trim().split(/\s+/);

          for (const word of words) {
            if (
              !/^[A-ZА-ЯҐІЇЄЁ'][a-zа-яґіїєё'-]*$/.test(word) &&
              !/^[A-ZА-ЯҐІЇЄЁ']$/.test(word) &&
              /[A-ZА-ЯҐІЇЄЁ']{2,}(?:-[A-ZА-ЯҐІЇЄЁ'][a-zа-яґіїєё'-]*)*/.test(
                word
              )
            ) {
              return false;
            }

            if (locale === "uk") {
              if (
                !/^[А-ЯҐґЇїІіЄє'][а-яґіїє'-]*(?:-[А-ЯҐґЇїІіЄє'][а-яґіїє'-]*)*$/.test(
                  word
                )
              ) {
                return false;
              }
            }

            if (locale === "ru") {
              if (!/^[А-ЯЁё'][а-яё'-]*(?:-[А-ЯЁё'][а-яё'-]*)*$/.test(word)) {
                return false;
              }
            }

            if (locale === "en") {
              if (!/^[A-Z'`][a-z'`-]*(?:-[A-Z'`][a-z'`-]*)*$/.test(word)) {
                return false;
              }
            }
          }

          return true;
        }
      )
      .test("no-leading-space", t("noLeadingSpace").toString(), (value) => {
        return value ? /^\S.*$/.test(value) : true;
      })
      .required(t("reqNameError").toString())
      .min(2, t("minCharsError").toString())
      .max(200, t("maxCharsError").toString()),

    email: yup
      .string()
      .email(t("validEmailError").toString())
      .required(t("reqEmailError").toString())
      .max(200, t("maxCharsError").toString())
      .min(2, t("minCharsError").toString()),
    phoneNumber: yup
      .string()
      .matches(/^[1-9]\d{11}$/, {
        message: t("validNumberError").toString(),
        excludeEmptyString: false,
      })
      .required(t("reqNumberError").toString()),
    budget: yup
      .string() // Use string type here
      .required(t("reqBudgetError").toString())
      .test("valid-number", t("numberBudgetError").toString(), (value) =>
        value ? /^\d+$/.test(value) : true
      )
      .test("max-digits", t("maxDigitsError").toString(), (value) =>
        value ? value.toString().length <= 17 : true
      ),

    description: yup.string().required(t("reqDescriptionError").toString()),
    aboutProject: yup.array().of(
      yup.object().shape({
        name: yup.string().required("Please select a project"),
        isChecked: yup.boolean().required("Please select a project"),
      })
    ),
  });
};
