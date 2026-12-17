import SiteShell from "../site-shell";
import PageHero from "../page-hero";
import { ContactPanel, OpenTabsGrid } from "../site-sections";

const pageDescription =
  "Yoga, babywearing, coding, and what Alexandra Colgan is currently reading, listening to and writing.";

export const metadata = {
  title: "Off Brief",
  description: pageDescription,
  alternates: { canonical: "open-tabs" },
  openGraph: {
    title: "Off Brief | Alexandra Colgan",
    description: pageDescription,
    url: "open-tabs",
  },
};

export default function OpenTabsPage() {
  return (
    <SiteShell>
      <div className="g">
        <PageHero
          tone="blue"
          kicker="Off Brief"
          title="Works in progress."
          image="/photos/smiling.webp"
          alt="Alexandra Colgan smiling, chin resting on her hand."
          position="50% 30%"
        >
          <p>Yoga, babywearing and coding are projects beyond the brief that I’m currently exploring. This is a space where I share what I’m learning, making and still figuring out.</p>
        </PageHero>
      </div>

      <OpenTabsGrid />

      <ContactPanel />
    </SiteShell>
  );
}
