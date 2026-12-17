import Image from "next/image";
import Link from "next/link";
import SiteShell from "./site-shell";
import PageHero from "./page-hero";
import { Star } from "./accents";
import { ContactPanel } from "./site-sections";
import {
  homeAbout,
  homeApproach,
  homeHero,
  homeServices,
  homeTabs,
  homeWork,
} from "./site-data";

export default function Home() {
  return (
    <SiteShell>
      <div className="g">
        <PageHero
          tone="choc"
          bottom
          title={`${homeHero.title} ${homeHero.titleAccent}.`}
          image={homeHero.image}
          alt={homeHero.imageAlt}
          position="50% 30%"
        >
          <p className="g-caps g-spread">
            <span>Freelance creative</span>
            <span>Copywriter</span>
            <span>Hong Kong</span>
          </p>
        </PageHero>

        <section className="g-statement g-blue">
          <Star shape="long" className="g-accent-inline" />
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
          <Star shape="eight" className="g-accent-inline" />
          <p className="g-caps">{homeServices.kicker}</p>
          <h2 className="g-title">{homeServices.title}</h2>
          <div className="g-columns">
            {homeServices.items.map((item, index) => (
              <article key={item.title}>
                <Star shape={["spiky", "twinkle", "eight"][index]} className="g-column-star" />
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
          <h2 className="g-title">{homeApproach.kicker}</h2>
          <div className="g-columns">
            {homeApproach.items.map((item, index) => (
              <article key={item.title}>
                <Star shape={["twinkle", "eight", "spiky"][index]} className="g-column-star" />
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

        <section className="g-section g-blue" id="tabs">
          <h2 className="g-title">{homeTabs.title}</h2>
          <p className="g-lead">{homeTabs.intro}</p>
          <ul className="g-tags">
            {homeTabs.tags.map((tag) => (
              <li key={tag.label}>
                <Link href={tag.href}>{tag.label}</Link>
              </li>
            ))}
          </ul>
          <Link className="g-button" href={homeTabs.ctaHref}>
            {homeTabs.ctaLabel}
          </Link>
        </section>

        <ContactPanel />
      </div>
    </SiteShell>
  );
}
