import { FC } from "react";
import s from "./ServicesGallery.module.scss";
import Image from "next/image";

interface CardProps {
  key: number;
  title: string;
  icon: string;
  w: number;
  h: number;
  itemTitle: string;
  description: string[];
}

const ServiceGalleryCard: FC<CardProps> = ({
  title,
  icon,
  w,
  h,
  itemTitle,
  description,
  ...props
}) => (
  <li className={s.card}>
      <div>
        <Image src={icon} alt={title} width={w} height={h} />
        <h2 className={s.subtitle}>{title}</h2>
      </div>
        <ul>
          {description.map((item, idx) => (
            <li className={s.item} key={idx}>
              {item}
            </li>
          ))}
        </ul>
  </li>
);

export default ServiceGalleryCard;