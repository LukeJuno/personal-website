import Image from "next/image";
import Link from "next/link";
import SiteShell from "./site-shell";
import Masthead from "./masthead";
import Squiggle from "./squiggle";
import TabCredentials from "./tab-credentials";
import { openTabs } from "./site-data";

export function tabBySlug(slug) {
  const tab = openTabs.find((item) => item.slug === slug);
  if (!tab) throw new Error(`No open tab with slug "${slug}"`);
  return tab;
}

const back = <Link href="/open-tabs">Off Brief</Link>;

function Credentials({ tab }) {
  return (
    <TabCredentials
      credentials={tab.credentials}
      credentialsLabel={tab.credentialsLabel}
      certificationLabel={tab.certificationLabel}
      certificationFile={tab.certificationFile}
      resumeLabel={tab.resumeLabel}
      resumeFile={tab.resumeFile}
    />
  );
}

function Yoga({ tab }) {
  return (
    <>
      <Masthead kicker={back} title={tab.title}>
        <p>{tab.body[0]}</p>
      </Masthead>
      <div className="ed-wide">
        <Squiggle>
          <Image src={tab.image} alt={tab.imageAlt} width={2200} height={1467} priority quality={90} sizes="(max-width: 860px) 100vw, 760px" />
        </Squiggle>
      </div>
      <div className="ed-columns">
        {tab.body.slice(1).map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <div className="ed-poses">
        {["Camel", "Wild thing", "Handstand", "Fallen angel"].map((title) => {
          const shot = tab.gallery.find((item) => item.title === title);
          return (
            <figure className={`ed-pose ed-pose-${title.split(" ")[0].toLowerCase()}`} key={title}>
              <Squiggle>
                <div className="ed-pose-photo">
                  <Image src={shot.src} alt={shot.alt} fill quality={90} sizes="(max-width: 860px) 100vw, 420px" />
                </div>
              </Squiggle>
              <figcaption>
                <strong>{shot.title}</strong>
                {shot.caption}
              </figcaption>
            </figure>
          );
        })}
      </div>
      <div className="ed-column">
        <Credentials tab={tab} />
      </div>
    </>
  );
}

function Babywearing({ tab }) {
  return (
    <div className="ed-uphold">
      <p className="ed-kicker">{back}</p>
      <a className="ed-uphold-logo" href="https://upholdbabywearing.com" target="_blank" rel="noreferrer">
        <img src="https://upholdbabywearing.com/assets/lockup-red.svg" alt="Uphold Babywearing" />
      </a>
      <h1>{tab.title}</h1>
      <p className="ed-standfirst">{tab.body[0]}</p>
      <p>{tab.body[1]}</p>
      <p>
        Visit{" "}
        <a href="https://upholdbabywearing.com" target="_blank" rel="noreferrer">
          upholdbabywearing.com
        </a>{" "}
        or follow along on Instagram at{" "}
        <a href="https://www.instagram.com/upholdbabywearing" target="_blank" rel="noreferrer">
          @upholdbabywearing
        </a>
        .
      </p>
    </div>
  );
}

function Currently({ tab }) {
  return (
    <>
      <Masthead kicker={back} title={tab.title}>
        <p>{tab.body[0]}</p>
      </Masthead>
      <div className="ed-spread">
        <div className="ed-stamp ed-stamp-photo">
          <Image src={tab.image} alt={tab.imageAlt} width={tab.imageWidth} height={tab.imageHeight} priority sizes="(max-width: 860px) 100vw, 320px" />
        </div>
        <dl>
          {tab.nowList.map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
              <dd>{row.note}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="ed-column">
        <p>{tab.body[1]}</p>
      </div>
    </>
  );
}

const PAGES = { yoga: Yoga, babywearing: Babywearing, currently: Currently };

export default function OpenTabPage({ slug }) {
  const tab = tabBySlug(slug);
  const Page = PAGES[slug];

  return (
    <SiteShell>
      <article className="ed-page">
        <Page tab={tab} />
        <nav className="ed-more" aria-label="More Off Brief">
          <span>More off brief</span>
          {openTabs
            .filter((item) => item.slug !== slug)
            .map((item) => (
              <Link href={item.href} key={item.slug}>
                {item.label}
              </Link>
            ))}
        </nav>
      </article>
    </SiteShell>
  );
}
