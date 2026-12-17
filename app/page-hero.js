import Image from "next/image";

/* The one page opening used across the site: a block of color beside a photo. */
export default function PageHero({ tone = "blue", kicker, title, image, alt, position, contain, media, bottom, children }) {
  return (
    <section className={`g-hero${bottom ? " g-hero-bottom" : ""}`}>
      <div className={`g-hero-copy g-${tone}`}>
        {kicker ? <p className="g-caps">{kicker}</p> : null}
        <h1>{title}</h1>
        <div className="g-hero-intro">{children}</div>
      </div>
      {media || (
        <div className={`g-hero-media${contain ? " g-hero-contain" : ""}`}>
          <Image
            src={image}
            alt={alt}
            fill
            priority
            sizes="(max-width: 860px) 130vw, 80vw"
            quality={90}
            style={position ? { objectPosition: position } : undefined}
          />
        </div>
      )}
    </section>
  );
}
