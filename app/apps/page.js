import Image from "next/image";
import Link from "next/link";
import SiteShell from "../site-shell";
import Masthead from "../masthead";
import TabCredentials from "../tab-credentials";
import { ContactPanel } from "../site-sections";
import { tabBySlug } from "../open-tab-page";
import { apps } from "./apps-data";

const pageDescription =
  "Apps by Alexandra Colgan, starting with Loubibi, a free baby tracker for sleep, feeds, pumps, diapers and growth.";

export const metadata = {
  title: "Apps",
  description: pageDescription,
  alternates: { canonical: "apps" },
  openGraph: {
    title: "Apps | Alexandra Colgan",
    description: pageDescription,
    url: "apps",
  },
};

const tab = tabBySlug("coding");

export default function AppsPage() {
  const [main] = apps;

  return (
    <SiteShell>
      <div className="ed-page">
        <Masthead kicker={<Link href="/open-tabs">Off Brief</Link>} title="Apps.">
          <p>Mostly I build things I want to exist.</p>
        </Masthead>

        <section className="ed-feature">
          <Link href={main.href}>
            <Image src="/apps/loubibi/banner.webp" alt="Loubibi baby tracker." width={2000} height={857} priority quality={90} sizes="(max-width: 700px) 100vw, 640px" />
          </Link>
          <div className="ed-feature-text">
            <h2>{main.name}</h2>
            <div>
              {main.caption ? <p>{main.caption}</p> : null}
              <p>{main.summary}</p>
              <Link className="ed-button" href={main.href}>
                View app
              </Link>
            </div>
          </div>
          <div className="ed-screens">
            {[1, 2, 3, 4].map((n) => (
              <Image key={n} src={`/apps/loubibi/screens/loubibi-0${n}.webp`} alt={`Loubibi screen ${n}.`} width={600} height={1300} sizes="(max-width: 860px) 45vw, 250px" />
            ))}
          </div>
        </section>

        <section className="ed-also">
          <h2>Also built</h2>
          {tab.projects.map((project) => (
            <div key={project.name}>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </div>
          ))}
        </section>

        <div className="ed-column">
          {tab.body.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <TabCredentials
            credentials={tab.credentials}
            certificationLabel={tab.certificationLabel}
            certificationFile={tab.certificationFile}
          />
        </div>
      </div>

      <ContactPanel />
    </SiteShell>
  );
}
