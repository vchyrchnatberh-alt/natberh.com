import { FC } from "react";
import s from "./Typography.module.scss";

interface TitleProps {
  tag?: keyof JSX.IntrinsicElements;
  children: string;
}

export const Title: FC<TitleProps> = ({ tag, children }) => {
  const Tag = tag || "h1";
  return <Tag className={tag === "h1" ? s.title : s.subtitle}>{children}</Tag>;
};


