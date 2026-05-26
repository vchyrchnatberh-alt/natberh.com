import { useTranslation } from 'next-i18next';
import s from './style.module.scss'
import PartnerCard from './PartnerCard';

const PartnersPage = () => {
  const { t } = useTranslation();
  const partners = [
    {
      image: '/partnerLogos/olimp-logo.png',
      width: 500,
      link: 'https://olimpdigital.com/',
      description: t('OlimpDigitalDescription')
    },
    {
      image: '/partnerLogos/spacehub_logo.png',
      width: 500,
      link: 'https://spacehub.in.ua/',
      description: t('SpacehubDescription')
    },
    {
      image: '/partnerLogos/deu_logo.png',
      width: 500,
      link: 'https://deu.com.ua/',
      description: t('DEUDescription')
    },
    {
      image: '/partnerLogos/convinco-logo.png',
      width: 500,
      link: 'https://www.convinco.co/',
      description: t('ConvincoDescription')
    },
  ]

  return (
    <>
      <div className={s.pageHeader}>
        <h1 className={s.title}>{t("partners")}</h1>
      </div>
      <div className={s.wrapper}>
        <div className={s.list}>
          {partners.map(el =>(
            <PartnerCard
              key={el.link}
              image={el.image} 
              description={el.description}
              link={el.link}
            />)
          )}
        </div>
      </div>
    </>
  )
}

export default PartnersPage