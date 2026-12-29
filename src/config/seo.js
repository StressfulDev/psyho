import {formatPrice, servicesList} from "../pages/Services/utils/servicesList";

export const SITE_URL = "https://psypolinam.ru";
export const SITE_NAME = "Полина Малышева — психолог онлайн";

const [individual, family] = servicesList;
const describe = ({minutes, price}) => `${minutes} минут — ${formatPrice(price)}`;

export const SEO_DEFAULT = {
  title: "Полина Малышева – Психолог ОНЛАЙН, помощь при тревоге и стрессе",
  description: `Клинический и семейный психолог Полина Малышева. Помощь при тревоге и стрессе онлайн. Консультация (${describe(individual)}), семейная терапия (${describe(family)}).`,
  ogImage: `${SITE_URL}/og-image.jpg`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: "Полина Малышева — клинический и семейный психолог",
  locale: "ru_RU",
  themeColor: "#2c241c",
  author: "Полина Малышева",
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
};

const person = {"@id": `${SITE_URL}/#person`};
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      inLanguage: "ru-RU",
      description: SEO_DEFAULT.description,
      publisher: person,
    },
    {
      "@type": "Person",
      ...person,
      name: SEO_DEFAULT.author,
      jobTitle: "Клинический и семейный психолог",
      url: `${SITE_URL}/`,
      image: SEO_DEFAULT.ogImage,
      telephone: "+79110372311",
      email: "info@psypolinam.ru",
      knowsLanguage: "ru",
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Санкт-Петербургский государственный университет",
      },
      makesOffer: servicesList.map(({header, minutes, price}) => ({
        "@type": "Offer",
        url: `${SITE_URL}/#services`,
        price,
        priceCurrency: "RUB",
        itemOffered: {
          "@type": "Service",
          name: `${header} онлайн`,
          description: `${header} онлайн, ${minutes} минут.`,
          provider: person,
          availableChannel: {
            "@type": "ServiceChannel",
            serviceUrl: `${SITE_URL}/#footer`,
          },
        },
      })),
    },
  ],
};
