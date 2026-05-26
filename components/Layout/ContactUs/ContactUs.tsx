import Container from "components/Container";
import Form from "components/Form/ContactForm";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import s from "./style.module.scss";

const ContactUs = () => {
  const { t } = useTranslation();
  const { pathname } = useRouter();

  return (
    <Container>
      <div
        id="contact-us"
        className={
          pathname !== "/contacts"
            ? s.container
            : s.container + " " + s.contacts
        }
      >
        <h2 className={s.title}>{t("contactUs")}</h2>
        {pathname !== "/contacts" ? (
          <AnimationOnScroll
            animateIn={s.titleAnimation}
            duration={1}
            animateOnce={true}
          >
            <h3 className={s.subtitle}>{t("contactUsTitle")}</h3>
          </AnimationOnScroll>
        ) : (
          <h3 className={s.subtitle}>{t("contactUsTitle")}</h3>
        )}
        <div className={s.main}>
          <Form />
          <AnimationOnScroll
            animateIn={s.contactsAnimation}
            duration={1}
            offset={0}
            animateOnce={true}
          >
            <ul className={s.contacts}>
              {/* <li className={s.contact}>
                <p>
                  <b>CEO</b>
                </p>
                <a href={`tel:+380675928412`} className={s.link}>
                  <span>+38 067 592 8412</span>
                </a>

                <p>{t("ViktorChyrchyk")}</p>
              </li> */}
              <li className={s.contact}>
                <p>
                  <b>Head of Sales</b>
                </p>
                <a href={`tel:+380506863719`} className={s.link}>
                  <span>+38 050 686 3719</span>
                </a>

                <p>{t("VitalyKhrebtan")}</p>
              </li>
              {/* <li className={s.contact}>
                <a href="mailto:mail@natberh.tech">mail@natberh.tech</a>
              </li> */}
            </ul>
          </AnimationOnScroll>
        </div>
      </div>
    </Container>
  );
};

export default ContactUs;
