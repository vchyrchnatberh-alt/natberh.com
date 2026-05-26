import { FC } from "react";
import s from "./Services.module.scss";
import Image from "next/image";
import { Description } from "components/typography";

interface CardProps {
  key: number;
  title: string;
  icon: string;
  w: number;
  h: number;
  desc: string;
}

const ServiceCard: FC<CardProps> = ({ title, icon, w, h, desc, ...props }) => (
  <li className={s.card}>
    <Image className={s.img} src={icon} alt={title} width={w} height={h} />
    <p className={s.subtitle}>{title}</p>
    <Description>{desc}</Description>
  </li>
);

export default ServiceCard;
