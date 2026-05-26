import ButtonCanvas from "components/Canvases/TechnologyCanvas";
import { ButtonHTMLAttributes, FC, ReactNode } from "react";
import s from './Button.module.scss'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: string;
  type: "button" | "submit";
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

const Button: FC<ButtonProps> = ({ children, type, onClick }) => (
  <button onClick={onClick} type={type} className={s.primaryButton}>
    {children}
  </button>
);

export default Button;