import Image from "next/image";
import Link from "next/link";
import SiteShell from "../site-shell";
import PageHero from "../page-hero";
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
  return (
    <SiteShell>
      <div className="g">
        <PageHero
          tone="blue"
          kicker="Off Brief"
          title="Apps."
          image="/photos/sofa.webp"
          alt="Alexandra Colgan seated on a sofa."
          position="50% 25%"
        >
          <p>Mostly I build things I want to exist.</p>
        </PageHero>
      </div>

      <div className="apps-page">
        <p className="apps-intro-copy">Apps I’ve made. This is where I experiment with vibe coding, using AI to
          turn small ideas into real things.</p>

        <ul className="apps-grid">
          {apps.map((app) => (
            <li className="app-row" key={app.slug}>
              {app.logo ? (
                <Image
                  className="app-row-logo"
                  src={app.logo}
                  alt=""
                  width={876}
                  height={264}
                  unoptimized
                />
              ) : (
                <Image
                  className="app-row-icon"
                  src={app.icon}
                  alt=""
                  width={88}
                  height={88}
                />
              )}
              <div className="app-row-text">
                <h2 className="app-row-name">{app.name}</h2>
                {app.caption ? (
                  <p className="app-card-caption">{app.caption}</p>
                ) : null}
                <p className="app-card-summary">{app.summary}</p>
                <Link
                  className="app-card-button"
                  href={app.href}
                  aria-label={`View ${app.name}`}
                >
                  View app
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="g">
        <section className="g-section g-butter">
          <h2 className="g-title">Other things I&rsquo;ve built</h2>
          <div className="g-columns">
            {tab.projects.map((project) => (
              <article key={project.name}>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="g-section g-paper g-prose">
          {tab.body.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <TabCredentials
            credentials={tab.credentials}
            certificationLabel={tab.certificationLabel}
            certificationFile={tab.certificationFile}
          />
        </section>
      </div>

      <ContactPanel />
    </SiteShell>
  );
}
