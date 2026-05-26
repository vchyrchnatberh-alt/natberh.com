import { FC } from "react";
import { useRouter } from "next/router";
// import ReactFlagsSelect from "react-flags-select";
// import { Gb, Ua, Ru } from "react-flags-select";

import s from "./Navbar.module.scss";
import { Select } from "antd";

const Locale: FC = () => {
  // const [selected, setSelected] = useState("");

  const router = useRouter();
  const { asPath } = router;

  const handleChange = (e: { value: string, label: React.ReactNode }) => {
    router.replace(asPath, undefined, { locale: e.value });
  };

  // const setLanguage = (lang: string) => {
  //   router.replace(router.pathname, undefined, { locale: lang });
  // };
  // const onSelect = (code: string): void => {
  //   if (code === "GB") setLanguage("en");
  //   if (code === "UA") setLanguage("uk");
  //   if (code === "RU") setLanguage("ru");
  //   setSelected(code);
  // };

  return (
    // <ReactFlagsSelect
    //   selected={selected}
    //   countries={["GB", "UA", "RU"]}
    //   className={s.locales}
    //   placeholder={router.locale === "en" ? <Gb /> : router.locale === "uk" ? <Ua /> : <Ru />}
    //   showSelectedLabel={false}
    //   onSelect={onSelect}
    //   showOptionLabel={false}
    //   selectedSize={38}
    //   optionsSize={38}
    // />

    <Select
      labelInValue
      placeholder={router.locale === "en" ? 'EN' : router.locale === "uk" ? "UA" : "RU"}
      style={{ width: 65 }}
      bordered={false}
      className={s.select}
      onChange={handleChange}
      options={[
        {
          value: 'uk',
          label: 'UA',
        },
        {
          value: 'en',
          label: 'EN',
        },
        {
          value: 'ru',
          label: 'RU',
        },
      ]}
    />
  );
};

export default Locale;
