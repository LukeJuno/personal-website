import { shareImage } from "../share-image";
import SiteShell from "../site-shell";
import { ContactPanel, LogoMarquee } from "../site-sections";
import Masthead from "../masthead";
import { Star } from "../accents";
import { PortfolioWork } from "../portfolio-work";
import { portfolioIntro, portfolioSelectedWork } from "../site-data";

const pageDescription =
  "Selected work for Sunkist, Hongkong Bank Foundation, Roche, Hong Kong Disneyland and Tropicana. Campaigns, brand platforms and copy by Alexandra Colgan.";

export const metadata = {
  title: "Portfolio",
  description: pageDescription,
  alternates: { canonical: "portfolio" },
  openGraph: {
    images: [shareImage],
    title: "Portfolio | Alexandra Colgan",
    description: pageDescription,
    url: "portfolio",
  },
};

export default function PortfolioPage() {
  return (
    <SiteShell>
      <div className="hp pf">
        <Masthead kicker={portfolioIntro.kicker} title={portfolioIntro.title}>
          <p>{portfolioIntro.intro}</p>
        </Masthead>

        <LogoMarquee />

        <section className="pf-work-section" id="work">
          <div className="hp-inner">
            <div className="pf-work-heading">
              <Star shape="twinkle" className="g-accent-inline g-accent-portfolio" />
              <p className="hp-kicker">{portfolioSelectedWork.kicker}</p>
              <div>
                <h2 className="pf-work-heading-title">
                  {portfolioSelectedWork.title}
                </h2>
                <p className="pf-work-heading-copy">
                  {portfolioSelectedWork.intro}
                </p>
              </div>
            </div>
            <PortfolioWork />
          </div>
        </section>

        <ContactPanel />
      </div>
    </SiteShell>
  );
}
