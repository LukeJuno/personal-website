import OpenTabPage, { tabBySlug } from "../open-tab-page";

const tab = tabBySlug("babywearing");
const socialTitle = "Babywearing Consultant in Hong Kong | Alexandra Colgan";
const socialImage = {
  url: "/photos/uphold.png",
  width: 720,
  height: 720,
  alt: "Uphold Babywearing logo.",
};

export const metadata = {
  title: tab.metaTitle,
  description: tab.metaDescription,
  keywords: [
    "babywearing consultant Hong Kong",
    "babywearing Hong Kong",
    "baby carrier fitting",
    "carrier library Hong Kong",
    "babywearing consultation",
  ],
  alternates: { canonical: "babywearing" },
  openGraph: {
    title: socialTitle,
    description: tab.metaDescription,
    url: "babywearing",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: tab.metaDescription,
    images: [socialImage.url],
  },
};

// Tells search engines explicitly what this page offers, where, and by whom.
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: tab.serviceName,
  description: tab.serviceDescription,
  serviceType: "Babywearing consultation",
  areaServed: { "@type": "Place", name: "Hong Kong" },
  provider: {
    "@type": "Person",
    name: "Alexandra Colgan",
    url: "https://alexandracolgan.com",
    email: "alexandracolgan@gmail.com",
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      name: "Babywearing certification",
      credentialCategory: "certification",
      recognizedBy: {
        "@type": "Organization",
        name: "Australian Babywearing Association",
      },
    },
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <OpenTabPage slug="babywearing" />
    </>
  );
}
