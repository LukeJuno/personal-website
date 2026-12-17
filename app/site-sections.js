import Image from "next/image";
import Link from "next/link";
import {
  brands,
  homeContact,
  openTabs,
  services,
  values,
} from "./site-data";
import { Star } from "./accents";

export function HeroPortrait() {
  return (
    <div className="portrait-shell">
      <div className="portrait-stage">
        <div className="portrait-stage-bar" aria-hidden="true" />
        <div className="portrait-backdrop" aria-hidden="true" />
        <div className="portrait-frame">
          <Image
            src="/profile-portrait.png"
            alt="Portrait of Alexandra Colgan seated on a sofa in a mustard dress."
            fill
            priority
            sizes="(max-width: 960px) 100vw, 42vw"
            className="portrait-image"
          />
        </div>
      </div>
      <div className="portrait-note">
        <span className="portrait-note-label">Based in Hong Kong</span>
        <span className="portrait-note-copy">
          Creative, writer, thinker, yogi, and mom.
        </span>
      </div>
    </div>
  );
}

export function PageIntro({ kicker, title, intro, aside }) {
  return (
    <section className="page-intro section-frame">
      <div className="section-meta">
        <p className="section-kicker">{kicker}</p>
      </div>
      <div className="section-content section-content-wide">
        <h1 className="page-title">{title}</h1>
        <p className="page-intro-copy">{intro}</p>
        {aside ? <p className="page-intro-aside">{aside}</p> : null}
      </div>
    </section>
  );
}

export function ValueGrid() {
  return (
    <div className="values-grid">
      {values.map((value) => (
        <article className="value-card" key={value.title}>
          <div className="value-icon" aria-hidden="true">
            {value.icon}
          </div>
          <h3>{value.title}</h3>
          <p>{value.description}</p>
        </article>
      ))}
    </div>
  );
}

export function ServicesGrid() {
  return (
    <div className="card-grid card-grid-three">
      {services.map((service) => (
        <article className="service-card" key={service.title}>
          <p className="card-label">Service</p>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
        </article>
      ))}
    </div>
  );
}

function MarqueeRow({ logos, direction }) {
  const looped = logos.concat(logos);
  return (
    <div className="pf-marquee-row">
      <div className={`pf-marquee-track pf-marquee-${direction}`}>
        {looped.map((brand, index) => (
          <img
            key={`${brand.name}-${index}`}
            src={brand.logo}
            alt={brand.name}
            className="pf-marquee-logo"
          />
        ))}
      </div>
    </div>
  );
}

export function LogoMarquee() {
  const half = Math.ceil(brands.length / 2);
  const rowA = brands.slice(0, half);
  const rowB = brands.slice(half);
  return (
    <div className="pf-marquee" aria-label="Brands Alexandra has worked with">
      <MarqueeRow logos={rowA} direction="left" />
      <MarqueeRow logos={rowB} direction="right" />
    </div>
  );
}

export function OpenTabsGrid() {
  return (
    <div className="ed-index">
      {openTabs.map((item) => (
        <article className={`ed-entry ed-entry-${item.slug}`} id={item.slug} key={item.slug}>
          <Link className="ed-stamp" href={item.href}>
            <span className="ed-entry-media">
            <Image
              src={item.slug === "coding" ? "/apps/loubibi/logo.webp" : item.image}
              alt={item.slug === "coding" ? "Loubibi baby tracker app." : item.imageAlt}
              fill
              sizes="(max-width: 860px) 100vw, 40vw"
            />
            </span>
          </Link>
          <p className="ed-kicker">{item.label}</p>
          <h2>
            <Link href={item.href}>{item.title}</Link>
          </h2>
          <p>{item.slug === "babywearing" ? "Uphold Babywearing: consultations, carrier try-ons and small workshops." : item.description}</p>
          <Link className="ed-link" href={item.href}>
            Read more
          </Link>
        </article>
      ))}
    </div>
  );
}

export function ContactPanel({
  title = homeContact.title,
  lead = homeContact.lead,
  body = homeContact.body,
}) {
  return (
    <section className="g g-contact g-choc" id="contact">
      <Star shape="spiky" className="g-accent-left" />
      <Star shape="twinkle" className="g-accent-right" />
      <h2 className="g-title">{title}</h2>
      <span className="g-rule" aria-hidden="true" />
      <p className="g-contact-lead">{lead}</p>
      {body.map((line) => (
        <p className="g-contact-body" key={line}>
          {line}
        </p>
      ))}
      <Link className="g-cta" href={homeContact.ctaHref}>
        {homeContact.ctaLabel}
      </Link>
    </section>
  );
}

export function HomeLinks() {
  const cards = [
    {
      href: "/about",
      kicker: "About",
      title: "Background, approach, and the way I like to work.",
    },
    {
      href: "/portfolio",
      kicker: "Portfolio",
      title: "Brands and sectors I’ve had the pleasure of working across.",
    },
    {
      href: "/services",
      kicker: "Services",
      title: "Campaigns, brand voice, websites, and editorial copy.",
    },
    {
      href: "/open-tabs",
      kicker: "Open Tabs",
      title: "Yoga, babywearing, coding, and the things I keep learning from.",
    },
  ];

  return (
    <div className="card-grid card-grid-three">
      {cards.map((card) => (
        <Link className="nav-card" href={card.href} key={card.href}>
          <p className="card-label">{card.kicker}</p>
          <h3>{card.title}</h3>
          <span className="nav-card-link">Open page</span>
        </Link>
      ))}
    </div>
  );
}
