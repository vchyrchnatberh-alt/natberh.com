import { ButtonHTMLAttributes, FC} from "react";
import s from './Button.module.scss'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  isOpen: boolean;
}

const BurgerButton: FC<ButtonProps>= ({
  onClick, isOpen
}) => (
  <button onClick={onClick}
        className={!isOpen ? s.hamburger : s.hamburger + " " + s.active}
      >
        <span className={s.bar}></span>
        <span className={s.bar}></span>
  </button>
);


export default BurgerButton;