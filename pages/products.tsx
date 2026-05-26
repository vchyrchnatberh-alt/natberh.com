import Container from "components/Container";
import { MetaTags } from "components/MetaTags/MetaTags";
import Link from "next/link";
import { useRouter } from "next/router";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import s from "components/PartnersPage/style.module.scss";
import Image from "next/image";

const screenshots = [
  { src: "/e-orenda/e-orenda-01.png", alt: "E-Orenda — allocation rules" },
];

const Products = () => {
  const { locale } = useRouter();

  const isUa = locale === "uk";

  const title = isUa ? "Наші продукти" : "Our Products";
  const description = isUa
    ? "Тут зібрані власні продукти NATBERH, які ми розробляємо та розвиваємо."
    : "Here you can find NATBERH’s in-house products we build and evolve.";

  const productName = isUa ? "E-Оренда" : "E-Orenda";
  const status = isUa ? "Власний продукт" : "In-house product • in development";
  const subtitle = isUa
    ? "B2B SaaS для автоматизації розподілу комунальних та експлуатаційних витрат у комерційних об’єктах."
    : "B2B SaaS for automated allocation of utility and operating costs in commercial buildings.";
  const buttonText = isUa ? "Детальніше" : "Learn more";

  return (
    <>
      <MetaTags
        metaDescription="metaDescriptionProducts"
        metaTitle="productsMetaTitle"
        metaKeywords="metaKeywordsProducts"
        ogTitle="productsMetaTitle"
        ogDescription="metaDescriptionProducts"
        url={"/products"}
        twitterTitle="productsMetaTitle"
        twitterDescription="metaDescriptionProducts"
      />
      <div className={s.pageHeader}>
        <h1 className={s.title}>{title}</h1>
      </div>
      <Container>
        <section style={{ padding: "40px 20px 80px" }}>
          <p
            style={{
              maxWidth: 720,
              margin: "0 auto 40px",
              textAlign: "center",
              lineHeight: 1.6,
              color: "#4F675A",
              fontSize: 20,
            }}
          >
            {description}
          </p>
          <div
            style={{
              maxWidth: 960,
              margin: "0 auto",
              display: "grid",
              gap: 24,
            }}
          >
            <article
              style={{
                padding: 32,
                borderRadius: 24,
                boxShadow: "0 12px 40px rgba(38, 74, 58, 0.10)",
                background:
                  "linear-gradient(180deg, #ffffff 0%, #f7fbf8 100%)",
                border: "1px solid rgba(106, 173, 133, 0.14)",
                display: "flex",
                flexDirection: "column",
                gap: 18,
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <h2
                  style={{
                    fontFamily: "Montserrat, sans-serif",
                    fontWeight: 700,
                    fontSize: 28,
                    margin: 0,
                    color: "#5E9F7A",
                    letterSpacing: "0.01em",
                  }}
                >
                  {productName}
                </h2>

                <span
                  style={{
                    display: "inline-flex",
                    alignSelf: "flex-start",
                    padding: "8px 14px",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#5E9F7A",
                    backgroundColor: "rgba(106, 173, 133, 0.12)",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  {status}
                </span>
              </div>

              <div
                style={{
                  width: "100%",
                  maxWidth: 820,
                  margin: "4px auto 0",
                  padding: 14,
                  borderRadius: 22,
                  backgroundColor: "#ffffff",
                  border: "1px solid rgba(106, 173, 133, 0.16)",
                  boxShadow: "0 10px 28px rgba(58, 95, 75, 0.10)",
                }}
              >
                <Image
                  src={screenshots[0].src}
                  alt={screenshots[0].alt}
                  width={1600}
                  height={900}
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                    borderRadius: 14,
                  }}
                />
              </div>

              <p
                style={{
                  margin: "2px 0 8px",
                  lineHeight: 1.75,
                  fontSize: 16,
                  color: "#4F675A",
                  maxWidth: 820,
                }}
              >
                {subtitle}
              </p>

              <div>
                <Link href="/products/e-orenda">
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "12px 24px",
                      borderRadius: 999,
                      backgroundColor: "#6AAD85",
                      color: "#ffffff",
                      fontWeight: 700,
                      fontSize: 14,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      boxShadow: "0 10px 24px rgba(106, 173, 133, 0.28)",
                      cursor: "pointer",
                    }}
                  >
                    {buttonText}
                  </div>
                </Link>
              </div>
            </article>
          </div>  
        </section>
      </Container>
    </>
  );
};

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
    },
  };
}

export default Products;

