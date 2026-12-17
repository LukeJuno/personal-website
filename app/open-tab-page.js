import Image from "next/image";
import PageHero from "./page-hero";
import Link from "next/link";
import SiteShell from "./site-shell";
import TabCredentials from "./tab-credentials";
import { openTabs } from "./site-data";

const HERO_TONES = { yoga: "olive", babywearing: "rust", currently: "rust" };

export function tabBySlug(slug) {
  const tab = openTabs.find((item) => item.slug === slug);
  if (!tab) throw new Error(`No open tab with slug "${slug}"`);
  return tab;
}

/**
 * Shared layout for the four Open Tabs detail pages (/yoga, /babywearing,
 * /coding, /currently). Content comes from `openTabs` in site-data.js — each
 * optional block below only renders if that tab has the data for it.
 */
export default function OpenTabPage({ slug, children }) {
  const tab = tabBySlug(slug);

  return (
    <SiteShell>
      <article className="tab-page">
        <div className="g">
          <PageHero
            tone={HERO_TONES[slug]}
            kicker={<Link href="/open-tabs">Off Brief</Link>}
            title={tab.title}
            image={tab.image}
            alt={tab.imageAlt}
            media={
              slug === "babywearing" ? (
                <div className="g-hero-media g-hero-logo">
                  <a href="https://upholdbabywearing.com" target="_blank" rel="noreferrer">
                    <img src="https://upholdbabywearing.com/assets/lockup-red.svg" alt="Uphold Babywearing" />
                  </a>
                </div>
              ) : null
            }
          >
            {tab.body?.length ? <p>{tab.body[0]}</p> : null}
          </PageHero>
        </div>

        {tab.body?.length > 1 || tab.comingSoon ? (
          <div className="tab-intro-band">
            <div className="tab-intro-band-inner">
              {tab.body.slice(1).map((line) => (
                <p key={line}>{line}</p>
              ))}
              {tab.comingSoon ? (
                <p>
                  {tab.comingSoon.text}{" "}
                  <a href={tab.comingSoon.href} target="_blank" rel="noreferrer">
                    {tab.comingSoon.linkLabel}
                  </a>
                  .
                </p>
              ) : null}
            </div>
          </div>
        ) : null}

        <div className="tab-page-body">
          {/* Babywearing: what a session actually involves */}
          {tab.sessions ? (
            <section className="tab-sessions">
              <h2>{tab.sessions.heading}</h2>
              <p>{tab.sessions.intro}</p>
              <dl>
                {tab.sessions.items.map((item) => (
                  <div key={item.name}>
                    <dt>{item.name}</dt>
                    <dd>{item.detail}</dd>
                  </div>
                ))}
              </dl>
              {tab.sessions.note ? (
                <p className="tab-sessions-note">{tab.sessions.note}</p>
              ) : null}
            </section>
          ) : null}

          {tab.price ? (
            <p className="tab-price">
              <strong>{tab.price.label}</strong>
              <span>{tab.price.value}</span>
            </p>
          ) : null}

          {/* Coding: project list */}
          {tab.projects?.length ? (
            <ul className="tab-projects">
              {tab.projects.map((project) => (
                <li key={project.name}>
                  <h2>
                    {project.href ? (
                      <a href={project.href} target="_blank" rel="noreferrer">
                        {project.name}
                      </a>
                    ) : (
                      project.name
                    )}
                  </h2>
                  <p>{project.description}</p>
                </li>
              ))}
            </ul>
          ) : null}

          {children}

          {/* Yoga: photo gallery — two columns, second column offset down so
              the pairs stagger. Each photo renders at its own native aspect
              ratio (no fixed/cropped height), since the source photos come
              in different sizes. */}
          {tab.gallery?.length ? (
            <div className="tab-photo-stack">
              {[0, 1].map((col) => (
                <div
                  className={`tab-photo-stack-col${col === 1 ? " tab-photo-stack-col-offset" : ""}`}
                  key={col}
                >
                  {tab.gallery
                    .filter((_, i) => i % 2 === col)
                    .map((shot) => (
                      <figure className="tab-photo-stack-item" key={shot.src}>
                        <Image
                          className="tab-photo-stack-image"
                          src={shot.src}
                          alt={shot.alt}
                          width={shot.width || 1000}
                          height={shot.height || 1000}
                          sizes="(max-width: 640px) 92vw, 440px"
                        />
                        {shot.title ? (
                          <figcaption>
                            <p className="tab-photo-stack-title">
                              {shot.title}
                            </p>
                            <p className="tab-photo-stack-caption">
                              {shot.caption}
                            </p>
                          </figcaption>
                        ) : null}
                      </figure>
                    ))}
                </div>
              ))}
            </div>
          ) : null}

          {tab.cta?.href ? (
            <div className="tab-actions">
              <a className="hp-button" href={tab.cta.href}>
                {tab.cta.label}
              </a>
              {tab.secondaryCta?.href ? (
                <a
                  className="hp-inline-link"
                  href={tab.secondaryCta.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {tab.secondaryCta.label}
                </a>
              ) : null}
            </div>
          ) : null}

          <TabCredentials
            credentials={tab.credentials}
            credentialsLabel={tab.credentialsLabel}
            certificationLabel={tab.certificationLabel}
            certificationFile={tab.certificationFile}
            resumeLabel={tab.resumeLabel}
            resumeFile={tab.resumeFile}
          />
        </div>

        <nav className="tab-page-more" aria-label="Other open tabs">
          <p className="hp-kicker">More off brief</p>
          <ul>
            {openTabs
              .filter((item) => item.slug !== slug)
              .map((item) => (
                <li key={item.slug}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
          </ul>
        </nav>
      </article>
    </SiteShell>
  );
}
