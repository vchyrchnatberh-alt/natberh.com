import { FC, ReactNode } from "react";
import s from "./Container.module.scss";

interface ContainerProps {
  children: ReactNode;
};

const Container: FC<ContainerProps> = ({ children }) => (
  <div className={s.container}>{children}</div>
);

export default Container;
