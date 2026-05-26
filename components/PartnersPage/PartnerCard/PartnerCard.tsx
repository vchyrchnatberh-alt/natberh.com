import { Description } from 'components/typography'
import s from './style.module.scss'
import Image from "next/image";
import { FC, useState } from 'react';
import Link from 'next/link';
import BriliantLogo from 'public/partnerLogos/BriliantLogo';
import {ExportOutlined} from '@ant-design/icons'
import { useTranslation } from 'next-i18next';

interface Props {
  image?: string
  description: string
  link: string
}

const PartnerCard:FC<Props> = ({image, description, link}) => {
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useTranslation();

  return (
    <div className={s.card} onClick={() => setIsOpen(!isOpen)}>
      <div className={s.imgWrapper}>
        {image ? <Image className={s.img} src={image} alt='alt' fill/> : <BriliantLogo/>}
      </div>
      <div className={s.content}>
        <Description classname={s.desc}>{description}</Description>
        <Link href={link} className={s.link} target='blank'><ExportOutlined rev={null}/> {t('visitWebSite')}</Link>
      </div>
    </div>
  )
}

export default PartnerCard