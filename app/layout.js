import "./globals.css";
import "./home.css";
import "./portfolio.css";
import "./apps.css";
import "./redesign.css";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
});
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata = {
  metadataBase: new URL("https://alexandracolgan.com"),
  title: {
    default: "Alexandra Colgan — Freelance Creative + Copywriter in Hong Kong",
    template: "%s | Alexandra Colgan",
  },
  description:
    "Creative campaigns, branding and copy. Hong Kong-based, available for freelance projects.",
  keywords: [
    "Alexandra Colgan",
    "creative",
    "copywriter",
    "writer",
    "Hong Kong",
    "yoga",
    "digital products",
    "storytelling",
  ],
  openGraph: {
    title: "Alexandra Colgan — Freelance Creative + Copywriter in Hong Kong",
    description:
      "Creative campaigns, branding and copy. Hong Kong-based, available for freelance projects.",
    url: "https://alexandracolgan.com",
    siteName: "Alexandra Colgan",
    locale: "en_HK",
    type: "website",
    images: [
      {
        url: "/og-square.png",
        width: 1200,
        height: 1200,
        alt: "Alexandra Colgan, freelance creative and copywriter in Hong Kong",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alexandra Colgan — Freelance Creative + Copywriter in Hong Kong",
    description:
      "Creative campaigns, branding and copy. Hong Kong-based, available for freelance projects.",
    images: ["/og-square.png"],
  },
  alternates: {
    canonical: "/",
  },
  category: "portfolio",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fff9ed",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
