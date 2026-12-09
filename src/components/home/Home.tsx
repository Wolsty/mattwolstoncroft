import Link from "next/link";
import {
  Cards,
  ContactBand,
  EditorialPage,
  Eyebrow,
  H2,
  Hero,
  Intro,
  Prose,
  Section,
  Stats,
  type CardItem,
} from "@/components/editorial/Editorial";
import s from "@/components/editorial/editorial.module.css";

const PROJECTS: CardItem[] = [
  {
    href: "https://www.backroadready.com",
    title: "Backroad Ready",
    kicker: "Live · Product, design and agent systems",
    tag: "Autonomous agents",
    text: "Wildfire readiness and backup power planning for homes in the rural West. Agents research and publish two new guides a week, re-check gear stock and ship dates every week, and send a weekly performance report. The power planner routes quote requests to a local electrician.",
    image: {
      src: "/images/projects/backroadready.jpg",
      alt: "Backroad Ready homepage: everyday prepping for outages and fire season.",
    },
    linkLabel: "Visit the site",
  },
  {
    href: "https://www.guiderates.com",
    title: "GuideRates",
    kicker: "Live · Product, design and agent systems",
    tag: "Autonomous agents",
    text: "A directory of Montana hunting and fishing outfitters with the prices they publish. Each month, agents re-verify prices against every outfitter's own site, apply removal requests, ship the changes through a preview check, and report on traffic and leads.",
    image: {
      src: "/images/projects/guiderates.jpg",
      alt: "GuideRates homepage: see the price before you call.",
    },
    linkLabel: "Visit the site",
  },
];

const WORK: CardItem[] = [
  {
    href: "/labnotes",
    title: "LabNotes.ai",
    kicker: "2025–Present · Co-founder",
    tag: "AI tutoring",
    text: "An AI tutor maximally helpful to a single student is often actively harmful to their learning. LabNotes.ai is the platform I built to resolve that.",
    image: { src: "/images/case-studies/labnotes/marketing-site.png", alt: "LabNotes.ai marketing site: hero reading “Learn it for real.” over a student working in a library." },
  },
  {
    href: "/cengage",
    title: "Cengage Content Studio",
    kicker: "2026–Present · Senior UX Manager",
    tag: "Generative AI",
    text: "Embedding generative AI as a core differentiator of a content platform without reducing the experience to “here's a button that generates stuff.”",
    image: { src: "/images/case-studies/cengage/agui-refine.png", alt: "Content Studio pilot: chat on the left, an exit ticket on a print-preview canvas on the right." },
  },
  {
    href: "/seekwell",
    title: "SeekWell / HelloEyes",
    kicker: "2022–2025 · Principal Designer",
    tag: "Health-tech",
    text: "Compressing the typical PM + designer + analyst workflow into a single seat, a mobile-first virtual vision center built to earn clinical trust from a smartphone.",
    image: { src: "/images/case-studies/seekwell/hero_HelloEyes.webp", alt: "SeekWell / HelloEyes: mobile-first virtual vision platform." },
  },
  {
    href: "/progrexion",
    title: "Progrexion",
    kicker: "2018–2021 · Senior Product Designer",
    tag: "Fintech",
    text: "Translating opaque, legalistic credit-repair processes into mobile-first experiences users could trust, track, and act on.",
    image: { src: "/images/case-studies/progrexion/creditrepair-com-onboarding.avif", alt: "Progrexion: CreditRepair.com onboarding flow designed for mobile-first sign-up." },
  },
  {
    href: "/jams",
    title: "JAMS Access",
    kicker: "2025–2026 · Lead Product Designer",
    tag: "Legal-tech",
    text: "Five user types, one product surface. Each role sees a different case, a different set of permissions, and a different meaning of the word “document” — but they all have to be in the same conversation, on the same day.",
    image: { src: "/images/case-studies/jams/case-list.png", alt: "JAMS Access Case List: 100+ cases filtered by type, with Case Name & Ref #, Type, Neutral, and Case Manager columns." },
  },
  {
    href: "/ipr",
    title: "iPR Software",
    kicker: "2014–2017 · UX Designer / Lead",
    tag: "Enterprise SaaS",
    text: "Every brand newsroom I shipped had to look and feel like the brand, not like iPR. Every product decision I made had to survive every brand newsroom it was about to power.",
    image: { src: "/images/case-studies/ipr/online-newsrooms.png", alt: "iPR-powered brand newsrooms across iPad devices: Toyota, Forever 21, American Heart Association, and more." },
  },
];

export function Home() {
  return (
    <EditorialPage
      nav={[
        { href: "#about", label: "About" },
        { href: "#work", label: "Work" },
        { href: "#projects", label: "Projects" },
        { href: "#featured", label: "Engineering" },
        { href: "#contact", label: "Contact" },
      ]}
      aside={{ href: "/work-with-me", label: "Work with me →" }}
    >
      <Hero
        name
        eyebrow="AI-native product design"
        eyebrowIcon="spark"
        title={
          <>
            <span style={{ display: "block" }}>Matthew</span>
            <span style={{ display: "block" }}>Wolstoncroft</span>
          </>
        }
        lead="Strategic product leader building AI-powered products from 0-to-1, shipping across design and code."
      />

      <Section id="about" tone="dark" grid>
        <Eyebrow icon="user">About</Eyebrow>
        <H2>Close to users and close to the build.</H2>
        <Prose>
          <p>
            Full-stack product builder with 10+ years of experience shaping intuitive, data-driven digital experiences across
            ed-tech, health-tech, fintech, and enterprise platforms. I pair UX design and product thinking with hands-on AI
            fluency, using modern models as a core material in the work, from rapid prototyping to shipped production
            features.
          </p>
          <p>
            I co-founded LabNotes.ai, an AI tutoring platform for higher-ed STEM. The tutor guides students in graduated steps
            instead of handing over answers, and faculty see how their class is actually learning. In parallel, I lead UX at
            Cengage for Content Studio, where generative AI is becoming the core material instructors use to author and adapt
            their courses. Earlier, I led design at SeekWell, the first-to-market AI-powered platform for getting new vision
            prescriptions approved by board-certified ophthalmologists, and drove conversion at Credit.com. Across every role
            I&apos;ve stayed close to users and close to the build, defining vision, aligning cross-functional teams, and
            delivering solutions that drive retention, trust, and growth.
          </p>
          <p>
            Outside of work you&apos;ll find me in the mountains, skiing, riding my bike, or chasing music under the open sky.
            I&apos;m happiest off the grid, chasing climbs, trails, and the perfect playlist.
          </p>
        </Prose>
      </Section>

      <Section id="work">
        <Eyebrow icon="layers">Selected work</Eyebrow>
        <H2>Products I&apos;ve helped shape.</H2>
        <Intro>AI tutoring, generative AI authoring, virtual vision care, consumer credit, legal dispute resolution and enterprise newsrooms.</Intro>
        <Cards items={WORK} />
      </Section>

      <Section id="projects" tone="gray" grid>
        <Eyebrow icon="repeat">Other projects</Eyebrow>
        <H2>Products that run themselves.</H2>
        <Intro>
          Fully autonomous, agent-run products. AI agents research, publish, maintain and report on a schedule, so the
          day-to-day work happens without anyone at the keyboard.
        </Intro>
        <Cards items={PROJECTS} />
      </Section>

      <Section id="featured" grid>
        <Eyebrow icon="code">Featured · Engineering</Eyebrow>
        <H2 wide>Teaching a machine to grade fairly.</H2>
        <Intro>
          Building an LLM-as-judge for an AI chemistry tutor, and the eval harness that caught it being wrong.
        </Intro>
        <Prose>
          <p>
            Two days of prompt rewrites that were never a prompt problem: a JSON prefill ending in a colon, an unset
            temperature that made the failure intermittent, and a fallback that silently scored zero. What replaced the tuning
            was an eval harness organised by problem shape rather than case count, now in production with a chemistry cohort,
            and open-sourced.
          </p>
        </Prose>
        <Stats
          items={[
            { value: "4", label: "rewrites of the judge prompt" },
            { value: "2 days", label: "spent on the wrong variable" },
            { value: "12 → 15", label: "eval cases, three problem shapes" },
            { value: "1 cycle", label: "to find it, once instrumented" },
          ]}
        />
        <div className={s.inlineActions}>
          <Link href="/llm-judge" className={`${s.btn} ${s.btnDark}`}>
            Read the case study ↗
          </Link>
        </div>
      </Section>

      <ContactBand
        title="Let's connect."
        text="Open to conversations about AI product design, design leadership, and shipping AI features people trust."
        links={[{ href: "/work-with-me", label: "Work with me" }]}
      />
    </EditorialPage>
  );
}
