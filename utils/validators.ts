import { Rule } from "antd/es/form";

export const validateField = (name: string) => {
  const required: Rule = {
    required: true,
    message: "Поле обов'язкове!",
  };
  const email: Rule = {
    type: "email",
    message: "Введіть правильну електронну адресу!",
  };
  const passwordLogin: Rule = {
    min: 6,
    message: "Введіть правильний пароль!",
  };

  switch (name) {
    case "email":
      return [required, email];

    case "passwordLogin":
      return [required, passwordLogin];

    case "vacansyFormDesc":
      return [required];

    case "vacansyFormTitle":
      return [required];
     
      case "applyYourName":
        return [required];

        case "applyFormContact":
        return [required];

        case "applyFormResidence":
          return [required];

          case "applyFormFile":
            return [required];
  }
};
