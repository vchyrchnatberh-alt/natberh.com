import { FC } from "react";
import s from "./Typography.module.scss";
import cn from "classnames";

interface DescriptionProps {
  tag?: keyof JSX.IntrinsicElements;
  children: string;
  classname?: string
}

export const Description: FC<DescriptionProps> = ({ tag, children, classname }) => {
  const Tag = tag || "p";
  return <Tag className={cn(s.description, classname)}>{children}</Tag>;
};