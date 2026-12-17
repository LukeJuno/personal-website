import SiteShell from "../site-shell";
import { ContactPanel, LogoMarquee } from "../site-sections";
import PageHero from "../page-hero";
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
    title: "Portfolio | Alexandra Colgan",
    description: pageDescription,
    url: "portfolio",
  },
};

export default function PortfolioPage() {
  return (
    <SiteShell>
      <div className="hp pf">
        <div className="g">
          <PageHero
            tone="blue"
            kicker={portfolioIntro.kicker}
            title={portfolioIntro.title}
            image="/photos/standing.webp"
            alt="Alexandra Colgan standing against a plain wall."
            position="78% 30%"
          >
            <p>{portfolioIntro.intro}</p>
          </PageHero>
        </div>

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
