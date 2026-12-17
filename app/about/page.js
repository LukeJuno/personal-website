import { shareImage } from "../share-image";
import Link from "next/link";
import SiteShell from "../site-shell";
import PageHero from "../page-hero";
import { Star } from "../accents";
import { ContactPanel } from "../site-sections";

const pageTitle = "About Alexandra Colgan | Creative Copywriter in Hong Kong";
const pageDescription =
  "Meet Alexandra Colgan, a Hong Kong-based freelance creative and copywriter who helps brands make sense of what they want to say.";

export const metadata = {
  // The doc's title is already a complete SEO title (name included), so it
  // uses `absolute` to skip layout.js's "%s | Alexandra Colgan" template.
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: "about" },
  openGraph: {
    images: [shareImage],
    title: pageTitle,
    description: pageDescription,
    url: "about",
  },
};

// Alexandra has lived in Hong Kong since 2004; the figure updates on each deploy.
const yearsInHongKong = new Date().getFullYear() - 2004;

// Each group stacks related numbers in one column.
const aboutFacts = [
  [
    { number: "10+", label: "Years as an advertising copywriter" },
    { number: "30+", label: "Brands I\u2019ve worked with" },
  ],
  [
    { number: "10+", label: "Years of yoga practice" },
    { number: "200", label: "Hours of teacher training" },
  ],
  [
    { number: "2", label: "Apps built so far" },
    { number: String(yearsInHongKong), label: "Years in Hong Kong" },
  ],
  [
    { number: "2", label: "Little girls" },
    { number: "1", label: "Crazy cat" },
  ],
];

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="g">
        <PageHero
          tone="blue"
          kicker="About"
          title={<>Hi, I&rsquo;m Alexandra.</>}
          image="/about/portrait.webp"
          alt="Portrait of Alexandra Colgan"
          position="50% 20%"
        >
          <p>A Hong Kong-based creative and copywriter.</p>
        </PageHero>

        <section className="g-section g-paper g-prose">

            <p>
              I work with clients who have something to say but need help
              working out the best way to say it.
            </p>
            <p>
              Sometimes that means brainstorming what a brand is and how
              they want to present themselves. Other times it means
              thinking of an idea for a campaign, getting into the weeds of
              a website, or writing a script, or creating a series of
              social content pieces.
            </p>
            <p>
              I&rsquo;ve been doing this for close to ten years. I&rsquo;m
              interested in good thinking, useful writing and work that
              feels like it came from actual people.
            </p>
        </section>

        <section className="g-section g-butter" aria-labelledby="about-facts-title">
          <Star shape="spiky" className="g-accent-inline" />
          <h2 className="g-title" id="about-facts-title">
            A few things about me
          </h2>
          <ul className="g-facts">
            {aboutFacts.flat().map((fact) => (
              <li key={fact.label}>
                <span>{fact.number}</span>
                {fact.label}
              </li>
            ))}
          </ul>
        </section>

        <section className="g-section g-rust g-prose">
          <p className="g-caps">Outside work</p>
          <p>
            I&rsquo;m a mom of two, so usually you&rsquo;ll find me
            babywearing one of my kids and hanging out with them.
            I&rsquo;ve also recently started spending a surprising amount
            of time vibe coding and trying out new AI tools. I have a
            few projects ongoing; they might take a while to finish but I
            hope to get them off the ground!
          </p>
          <Link className="g-button" href="/open-tabs">
            Check out what I&rsquo;m doing
          </Link>
        </section>
      </div>

      <ContactPanel
        title="Have a project in mind?"
        lead={<>Tell me what you&rsquo;ve been working on.</>}
        body={["I\u2019d love to hear about it."]}
      />
    </SiteShell>
  );
}
