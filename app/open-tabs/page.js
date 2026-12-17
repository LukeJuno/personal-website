import { shareImage } from "../share-image";
import SiteShell from "../site-shell";
import Masthead from "../masthead";
import { ContactPanel, OpenTabsGrid } from "../site-sections";

const pageDescription =
  "Yoga, babywearing, coding, and what Alexandra Colgan is currently reading, listening to and writing.";

export const metadata = {
  title: "Off Brief",
  description: pageDescription,
  alternates: { canonical: "open-tabs" },
  openGraph: {
    images: [shareImage],
    title: "Off Brief | Alexandra Colgan",
    description: pageDescription,
    url: "open-tabs",
  },
};

export default function OpenTabsPage() {
  return (
    <SiteShell>
      <Masthead kicker="Off Brief" title="Works in progress">
        <p>Yoga, babywearing and vibe coding are projects beyond the brief that I’m currently exploring. This is a space where I share what I’m learning, making and still figuring out.</p>
      </Masthead>

      <OpenTabsGrid />

      <ContactPanel />
    </SiteShell>
  );
}
