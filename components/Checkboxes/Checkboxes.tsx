import React from "react";
import { setIsChecked } from "redux/features/checkboxesSlice";
import { useAppDispatch, useAppSelector } from "hooks/reduxHooks";
import s from "./style.module.scss";

export interface Checkboxes {
  name: string;
  isChecked: boolean;
}

const Checkboxes = () => {
  const { value } = useAppSelector((state) => state.check);
  const dispatch = useAppDispatch();

  const handleCheckboxClick = (name: string) => {
    dispatch(setIsChecked(name));
  };

  return (
    <div className={s.container}>
      {value.map((c) => (
        <button
          key={c.name}
          type="button"
          className={c.isChecked ? s.checkboxChecked : s.checkbox}
          onClick={() => {
            handleCheckboxClick(c.name);
          }}
        >
          {c.name}
        </button>
      ))}
    </div>
  );
};

export default Checkboxes;
