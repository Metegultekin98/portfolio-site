import { contacts } from "./contacts";
import { siteUrl } from "./site";

export const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Mete Gültekin",
    jobTitle: "Full stack and mobile developer",
    url: siteUrl,
    image: `${siteUrl}/images/me.jpg`,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Haliç University",
    },
    sameAs: contacts
      .map(({ href }) => href)
      .filter((href) => href.startsWith("https")),
  },
};
