import { FC } from "react";
import s from "./Advantages.module.scss";
import Image from "next/image";

interface CardProps {
  key: number;
  subtitle: string;
  content: string;
  icon: string;
  w: number;
  h: number
}

const AdvantageCard: FC<CardProps> = ({ subtitle, content, icon, w, h, ...props }) => (
  <li className={s.item}>
    <div className={s.picture}>
    <Image className={s.img} src={icon} alt={subtitle} width={w} height={h} />
    </div>
    <h3 className={s.subtitle}>{subtitle}</h3>
    <p className={s.content}>{content}</p>
  </li>
);

export default AdvantageCard;
