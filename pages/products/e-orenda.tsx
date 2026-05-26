import Container from "components/Container";
import { MetaTags } from "components/MetaTags/MetaTags";
import Image from "next/image";
import { useRouter } from "next/router";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

const screenshots = [
  {
    src: "/e-orenda/e-orenda-01.png",
    altUa: "E-Оренда — Головна сторінка",
    altEn: "E-Orenda — main page",
    titleUa: "Головна сторінка",
    titleEn: "Main page",
    descriptionUa:
      "Головна сторінка E-Оренда.",
    descriptionEn:
      "The main page of E-Orenda.",
  },
  {
    src: "/e-orenda/e-orenda-02.png",
    altUa: "Таблиця створення рахунків в E-Оренда",
    altEn: "E-Orenda — invoice generation table",
    titleUa: " Таблиця створення рахунків",
    titleEn: "Invoice generation table",
    descriptionUa:
      "Таблиця створення рахунків за різними сервісами такі як електрика, вода, тепло і тд.",
    descriptionEn:
      "The invoice generation table for different services such as electricity, water, heating, etc.",
  },
  {
    src: "/e-orenda/e-orenda-03.png",
    altUa: "Графік платежів в E-Оренда",
    altEn: "E-Orenda — payment chart",
    titleUa: "Графік платежів",
    titleEn: "Payment Chart",
    descriptionUa:
      "Графік платежів резидента, який відображає історію та деталі платежів за різні проміжки часу.",
    descriptionEn:
      "A payment chart for residents that displays payment history and details for different time periods.",
  },
  {
    src: "/e-orenda/e-orenda-04.png",
    altUa: "Рахунок за платіж в E-Оренда",
    altEn: "E-Orenda — cost input",
    titleUa: "Рахунок за платіж",
    titleEn: "Cost input",
    descriptionUa:
      "Форма для виведення витрат за різними послугами.",
    descriptionEn:
      "A form for entering costs for different services.",
  },
  {
    src: "/e-orenda/e-orenda-05.png",
    altUa: "Сторінка компаній в E-Оренда",
    altEn: "E-Orenda — companies page",
    titleUa: "Сторінка компаній",
    titleEn: "Companies page",
    descriptionUa:
      "Сторінка, у котрій надавач послуг може керувати інформацією про свої компанії.",
    descriptionEn:
      "A page where service providers can manage information about their companies.",
  },
];

const EOrendaProductPage = () => {
  const { locale } = useRouter();
  const isUa = locale === "uk";

  const title = isUa ? "E-Оренда" : "E-Orenda";

  const subtitle = isUa
    ? "B2B SaaS для власників і керуючих комерційною нерухомістю: автоматизація розподілу та нарахування комунальних і експлуатаційних витрат."
    : "B2B SaaS for owners and managers of commercial real estate: automated allocation and billing of utility and operating costs.";

  const description = isUa
    ? "Є-Оренда — це B2B SaaS для власників і керуючих великими комерційними об’єктами (торгові центри, бізнес-центри, коворкінги), який автоматизує розподіл та нарахування всіх комунальних і експлуатаційних витрат між великою кількістю резидентів/орендарів. Платформа дозволяє вносити суми по кожній послузі (електрика, вода, тепло, охорона, прибирання, вивіз сміття тощо), налаштовувати правила розподілу (за площею, часткою, коефіцієнтами або групами) та швидко формувати нарахування/рахунки і звітність. Рішення зменшує ручну роботу та помилки, пришвидшує виставлення платежів і робить розрахунки прозорими. Модель монетизації — підписка. Поточний етап: продукт працює й використовується партнером; паралельно розширюємо функціонал."
    : "E-Orenda is a B2B SaaS platform for owners and managers of large commercial properties (shopping malls, business centers, coworking spaces) that automates allocation and billing of all utility and operating costs across many residents/tenants. The platform lets you enter amounts for each service (electricity, water, heating, security, cleaning, waste disposal, etc.), configure allocation rules (by area, share, coefficients or groups), and quickly generate charges/invoices and reporting. The solution reduces manual work and errors, speeds up payment issuance and makes calculations transparent. The monetization model is subscription-based. Current stage: the product is live and used by a partner; we are in parallel expanding functionality.";

  const featuresTitle = isUa ? "Функції" : "Key features";

  const features = isUa
    ? [
        "Внесення витрат по послугах (електрика / вода / тепло / охорона / прибирання / тощо)",
        "Гнучкий конструктор правил розподілу (площа / частка / коефіцієнти / групи / винятки)",
        "Автоматичні нарахування та формування рахунків",
        "Кабінет резидента з деталізацією і історією",
        "Ролі доступу та журнал змін (аудит)",
        "Звітність по витратах і нарахуваннях",
      ]
    : [
        "Cost input by service (electricity / water / heating / security / cleaning / etc.)",
        "Flexible allocation rules engine (area / share / coefficients / groups / exceptions)",
        "Automated calculation and invoice generation",
        "Resident portal with detailed breakdowns and history",
        "Access roles and change log (audit trail)",
        "Reporting on costs and allocations",
      ];

  const heroBadge = isUa ? "B2B SaaS продукт" : "B2B SaaS product";

  const heroLead = isUa
    ? "Платформа для автоматизації розподілу витрат, формування нарахувань і прозорої взаємодії з резидентами."
    : "A platform for automated cost allocation, invoice generation, and transparent interaction with residents.";

  const heroHighlights = isUa
    ? ["Автоматизація нарахувань", "Гнучкі правила розподілу", "Прозора звітність"]
    : ["Automated billing", "Flexible allocation rules", "Transparent reporting"];

  return (
    <>
      <MetaTags
        metaDescription="metaDescriptionEOrenda"
        metaTitle="eOrendaMetaTitle"
        metaKeywords="metaKeywordsEOrenda"
        ogTitle="eOrendaMetaTitle"
        ogDescription="metaDescriptionEOrenda"
        url={"/products/e-orenda"}
        twitterTitle="eOrendaMetaTitle"
        twitterDescription="metaDescriptionEOrenda"
      />

<div
  style={{
    position: "relative",
    overflow: "hidden",
    background:
      "linear-gradient(180deg, #ffffff 0%, #f4fbf7 55%, #eef8f2 100%)",
    padding: "110px 0 70px",
  }}
>
  <div
    style={{
      position: "absolute",
      top: -120,
      left: -120,
      width: 320,
      height: 320,
      borderRadius: "50%",
      background: "rgba(106, 173, 133, 0.10)",
      filter: "blur(10px)",
    }}
  />
  <div
    style={{
      position: "absolute",
      right: -100,
      top: 40,
      width: 260,
      height: 260,
      borderRadius: "50%",
      background: "rgba(94, 159, 122, 0.10)",
      filter: "blur(10px)",
    }}
  />

  <Container>
    <div
      style={{
        maxWidth: 980,
        margin: "0 auto",
        padding: "0 20px",
        textAlign: "center",
        position: "relative",
        zIndex: 1,
      }}
    >
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "8px 16px",
          borderRadius: 999,
          backgroundColor: "rgba(106, 173, 133, 0.12)",
          color: "#5E9F7A",
          fontWeight: 700,
          fontSize: 13,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: 20,
        }}
      >
        {heroBadge}
      </span>

      <h1
        style={{
          fontFamily: "Montserrat, sans-serif",
          fontWeight: 800,
          fontSize: "clamp(34px, 6vw, 56px)",
          lineHeight: 1.08,
          color: "#5E9F7A",
          margin: "0 0 18px",
          letterSpacing: "-0.02em",
        }}
      >
        {title}
      </h1>

      <p
        style={{
          maxWidth: 860,
          margin: "0 auto 18px",
          lineHeight: 1.75,
          fontSize: 20,
          color: "#4F675A",
          fontWeight: 500,
        }}
      >
        {subtitle}
      </p>

      <p
        style={{
          maxWidth: 760,
          margin: "0 auto 30px",
          lineHeight: 1.75,
          fontSize: 17,
          color: "#6A8173",
        }}
      >
        {heroLead}
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        {heroHighlights.map((item) => (
          <span
            key={item}
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "10px 16px",
              borderRadius: 999,
              backgroundColor: "#ffffff",
              border: "1px solid rgba(106, 173, 133, 0.16)",
              boxShadow: "0 10px 24px rgba(58, 95, 75, 0.08)",
              color: "#587062",
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  </Container>
</div>

      <Container>
        <section
          style={{
            padding: "40px 20px 70px",
            maxWidth: 1080,
            margin: "0 auto",
          }}
        >
          <p
            style={{
              lineHeight: 1.8,
              marginBottom: 36,
              fontSize:20,
              color: "#4F675A",
            }}
          >
            {description}
          </p>

          <h2
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontWeight: 700,
              fontSize: 22,
              marginBottom: 18,
              color: "#5E9F7A",
            }}
          >
            {featuresTitle}
          </h2>

          <ul
            style={{
              paddingLeft: 22,
              marginBottom: 52,
              color: "#4F675A",
              fontSize: 20,
            }}
          >
            {features.map((item) => (
              <li
                key={item}
                style={{
                  marginBottom: 10,
                  lineHeight: 1.7,
                }}
              >
                {item}
              </li>
            ))}
          </ul>

          <div style={{ marginBottom: 24 }}>
            <h2
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 700,
                fontSize: 22,
                marginBottom: 16,
                color: "#5E9F7A",
              }}
            >
              {isUa ? "Скріншоти інтерфейсу" : "Product screenshots"}
            </h2>

            <p
              style={{
                marginBottom: 24,
                lineHeight: 1.7,
                fontSize: 20,
                color: "#587062",
               
              }}
            >
              {isUa
                ? "Нижче — декілька скріншотів робочих екранів E-Оренди з коротким поясненням, що саме показано на кожному з них."
                : "Below are several screenshots of E-Orenda in action, each with a short explanation of what is shown and what it is used for."}
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: 32,
              maxWidth: 1200,
              margin: "0 auto",
            }}
          >
            {screenshots.map((shot) => (
              <figure
                key={shot.src}
                style={{
                  margin: 0,
                  borderRadius: 22,
                  overflow: "hidden",
                  boxShadow: "0 14px 42px rgba(58, 95, 75, 0.12)",
                  background:
                    "linear-gradient(180deg, #ffffff 0%, #f7fbf8 100%)",
                  border: "1px solid rgba(106, 173, 133, 0.14)",
                  padding: 18,
                }}
              >
                <div
                  style={{
                    borderRadius: 16,
                    overflow: "hidden",
                    backgroundColor: "#ffffff",
                    border: "1px solid rgba(106, 173, 133, 0.12)",
                    boxShadow: "0 10px 28px rgba(58, 95, 75, 0.08)",
                    marginBottom: 18,
                  }}
                >
                  <Image
                    src={shot.src}
                    alt={isUa ? shot.altUa : shot.altEn}
                    width={1600}
                    height={1000}
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                    }}
                  />
                </div>

                <figcaption>
                  <h3
                    style={{
                      margin: "0 0 10px",
                      fontFamily: "Montserrat, sans-serif",
                      fontWeight: 700,
                      fontSize: 24,
                      color: "#5E9F7A",
                    }}
                  >
                    {isUa ? shot.titleUa : shot.titleEn}
                  </h3>

                  <p
                    style={{
                      margin: 0,
                      lineHeight: 1.75,
                      fontSize: 19,
                      color: "#4F675A",
                    }}
                  >
                    {isUa ? shot.descriptionUa : shot.descriptionEn}
                  </p>
                </figcaption>
              </figure>
            ))}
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

export default EOrendaProductPage;