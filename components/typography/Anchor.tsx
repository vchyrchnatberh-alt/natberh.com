import { FC } from "react";
import s from "./Typography.module.scss";

interface DescriptionProps {
  children: string;
}

export const Anchor: FC<DescriptionProps> = ({ children }) => {
  return <span className={s.link}>{children}</span>;
};