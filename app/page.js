import Image from "next/image";
import Link from "next/link";
import SiteShell from "./site-shell";
import {
  homeAbout,
  homeApproach,
  homeContact,
  homeHero,
  homeServices,
  homeTabs,
  homeWork,
} from "./site-data";

function Split({ image, alt, title, text, cta, href, tone, reverse }) {
  return (
    <div className={`g-split g-${tone}${reverse ? " g-split-reverse" : ""}`}>
      <div className="g-split-copy">
        <h3 className="g-title">{title}</h3>
        <p>{text}</p>
        <Link className="g-button" href={href}>
          {cta}
        </Link>
      </div>
      <div className="g-split-media">
        <Image src={image} alt={alt} fill sizes="(max-width: 860px) 100vw, 50vw" />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <SiteShell>
      <div className="g">
        <section className="g-hero">
          <div className="g-hero-copy g-choc">
            <h1>
              {homeHero.title} {homeHero.titleAccent}.
            </h1>
            <p className="g-caps g-spread">
              <span>Freelance creative</span>
              <span>Copywriter</span>
              <span>Hong Kong</span>
            </p>
          </div>
          <div className="g-hero-media">
            <Image
              src={homeHero.image}
              alt={homeHero.imageAlt}
              fill
              priority
              sizes="(max-width: 860px) 100vw, 50vw"
            />
          </div>
        </section>

        <section className="g-statement g-blue">
          {homeHero.intro.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <Link className="g-button" href="/portfolio">
            See my work
          </Link>
        </section>

        <section className="g-split g-paper" id="about">
          <div className="g-split-media">
            <Image
              src={homeAbout.image}
              alt={homeAbout.imageAlt}
              fill
              sizes="(max-width: 860px) 100vw, 50vw"
            />
          </div>
          <div className="g-split-copy">
            <p className="g-caps">{homeAbout.kicker}</p>
            <h2 className="g-title">{homeAbout.title}</h2>
            {homeAbout.paragraphs.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <Link className="g-button" href="/about">
              More about me
            </Link>
          </div>
        </section>

        <section className="g-section g-butter" id="services">
          <p className="g-caps">{homeServices.kicker}</p>
          <h2 className="g-title">{homeServices.title}</h2>
          <div className="g-columns">
            {homeServices.items.map((item) => (
              <article key={item.title}>
                <h3>
                  <em>{item.lead}</em> {item.title}
                </h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
          <p>{homeServices.note}</p>
        </section>

        <section className="g-section g-rust">
          <p className="g-caps">{homeApproach.kicker}</p>
          <h2 className="g-title">{homeApproach.title}</h2>
          <div className="g-columns">
            {homeApproach.items.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="g-section g-paper g-work" id="work">
          <p className="g-caps">{homeWork.kicker}</p>
          <h2 className="g-title">{homeWork.title}</h2>
          <p className="g-lead">{homeWork.intro}</p>
          <div className="g-work-row">
            {homeWork.items.map((item) => (
              <Link href={item.href} key={item.title}>
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  width={840}
                  height={520}
                  sizes="(max-width: 860px) 100vw, 33vw"
                />
                <h3>{item.title}</h3>
                <p className="g-caps">{item.sector}</p>
                <p>{item.discipline}</p>
              </Link>
            ))}
          </div>
          <Link className="g-button" href="/portfolio">
            See my portfolio
          </Link>
        </section>

        <section id="tabs">
          <div className="g-section g-blue">
            <p className="g-caps">{homeTabs.kicker}</p>
            <h2 className="g-title">{homeTabs.title}</h2>
            <p className="g-lead">{homeTabs.intro}</p>
            <ul className="g-tags">
              {homeTabs.tags.map((tag) => (
                <li key={tag.label}>
                  <Link href={tag.href}>{tag.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <Split
            tone="olive"
            title="Yoga"
            text="Student and teacher."
            cta="More about yoga"
            href="/yoga"
            image="/tabs/yoga-lead.webp"
            alt="Alexandra in a yoga pose."
          />
          <Split
            reverse
            tone="butter"
            title="Babywearing"
            text="Consultations, carrier try-ons and small workshops in Hong Kong."
            cta="More about babywearing"
            href="/babywearing"
            image="/tabs/babywearing-lead.webp"
            alt="Alexandra carrying her newborn in a red ring sling."
          />
        </section>

        <section className="g-section g-choc g-contact" id="contact">
          <h2 className="g-title">{homeContact.title}</h2>
          <p className="g-lead">{homeContact.lead}</p>
          {homeContact.body.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <Link className="g-button" href={homeContact.ctaHref}>
            {homeContact.ctaLabel}
          </Link>
        </section>
      </div>
    </SiteShell>
  );
}
