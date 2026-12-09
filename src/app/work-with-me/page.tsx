import type { Metadata } from "next";
import Link from "next/link";
import {
  Cards,
  ContactBand,
  EditorialPage,
  Eyebrow,
  H2,
  Hero,
  Intro,
  Points,
  Prices,
  Prose,
  Section,
  Stats,
  Status,
} from "@/components/editorial/Editorial";

/**
 * Public offer page (no site password; see the matcher in src/middleware.ts).
 * It links only to pages that are also public: /labnotes and /llm-judge.
 */
export const metadata: Metadata = {
  title: "Ship your AI feature",
  description:
    "Fractional AI product design engineer. I design your AI feature and ship it in your codebase: interaction design, production front end, and the evals that keep it honest.",
  alternates: { canonical: "/work-with-me" },
  openGraph: {
    title: "Ship your AI feature · Matthew Wolstoncroft",
    description:
      "Fractional AI product design engineer for AI teams. Design and production front-end code, on a monthly retainer.",
    url: "/work-with-me",
  },
};

export default function WorkWithMe() {
  return (
    <EditorialPage
      nav={[
        { href: "#problem", label: "The problem" },
        { href: "#what-i-do", label: "What I do" },
        { href: "#proof", label: "Proof" },
        { href: "#how-it-works", label: "How it works" },
        { href: "#contact", label: "Contact" },
      ]}
      aside={{ href: "/labnotes", label: "LabNotes.ai case study" }}
    >
      <Hero
        eyebrow="Matthew Wolstoncroft · Fractional AI product design engineer"
        eyebrowIcon="user"
        title="Your model works. The product around it doesn't yet."
        lead={
          <>
            I design your AI feature and ship it in your codebase, so there&apos;s no handoff and nothing lost between
            the mockup and the merge.
          </>
        }
      >
        <Status>Taking one new client · Remote, Mountain Time</Status>
      </Hero>

      <Section id="problem" tone="dark" grid>
        <Eyebrow icon="target">The problem I solve</Eyebrow>
        <H2>A promising demo isn&apos;t a product people trust.</H2>
        <Prose>
          <p>
            Getting an AI feature from demo to trusted is mostly design and front-end work. What does the product say
            when the model is unsure? How does a user correct it? What happens when it&apos;s wrong, and who notices?
            Most teams answer those questions late, with an engineer doing the design or a designer handing off files
            that never quite get built.
          </p>
          <p>
            <strong>I close that gap.</strong> I make the design calls and write the code that ships them.
          </p>
        </Prose>
      </Section>

      <Section id="what-i-do" tone="gray">
        <Eyebrow icon="layers">What I do</Eyebrow>
        <H2>Design and code, by one person.</H2>
        <Intro>
          Everything between the model and the person using it, from the first flow to the eval that guards it.
        </Intro>
        <Points
          items={[
            {
              icon: "chat",
              title: "AI interaction design",
              body: "Conversation flows, how the product signals confidence and uncertainty, human review and correction, guardrails, and what happens when the model fails.",
            },
            {
              icon: "code",
              title: "Production front end",
              body: "React, Next.js and TypeScript, in your repo, following your patterns and design system.",
            },
            {
              icon: "layers",
              title: "The AI layer behind the screen",
              body: "Prompt chains, retrieval, streaming responses, and model calls split by job so each one can be tested on its own.",
            },
            {
              icon: "gauge",
              title: "Evals for the experience",
              body: "Replaying real conversations against the live feature, with negative controls, so a prompt change that quietly breaks the product gets caught before release.",
            },
          ]}
        />
      </Section>

      <Section id="proof">
        <Eyebrow icon="chart">Proof</Eyebrow>
        <H2>Shipped in a live college course this fall.</H2>
        <Prose>
          <p>
            I co-founded <Link href="/labnotes">LabNotes.ai</Link>, an AI tutor for college chemistry where the
            instructor controls how much help the tutor gives, assignment by assignment. I designed and built the AI
            experience end to end: the instructor controls, the student tutor, a separate grading model, the faculty
            insights dashboards and an assistant for professors.
          </p>
        </Prose>
        <Stats
          items={[
            { value: "1 semester", label: "from idea to an AI product running in a live college course" },
            { value: "2 models", label: "a tutor and a separate judge, split so grading stays fair" },
            { value: "End to end", label: "interaction design, front end and the AI layer, by one person" },
            { value: "Evals", label: "a replay harness that tests the AI against real conversations" },
          ]}
        />
        <Cards
          items={[
            {
              href: "/labnotes",
              title: "LabNotes.ai",
              kicker: "Co-founder · Higher-ed STEM",
              tag: "AI tutoring",
              text: "An AI tutor where the instructor decides how much it helps. The product, the decisions behind it, and what shipped.",
              image: {
                src: "/images/case-studies/labnotes/marketing-site.png",
                alt: "LabNotes.ai marketing site hero.",
              },
            },
            {
              href: "/llm-judge",
              title: "Teaching a machine to grade fairly",
              kicker: "LabNotes.ai · Evals",
              tag: "Engineering",
              text: "How the grader went wrong, the eval harness that caught it, and what I'd do first next time.",
              image: {
                src: "/images/case-studies/labnotes/ai-insights-overview.png",
                alt: "LabNotes.ai AI Insights overview dashboard.",
              },
            },
          ]}
        />
      </Section>

      <Section id="how-it-works" tone="gray" grid>
        <Eyebrow icon="clock">How it works</Eyebrow>
        <H2>A set block of hours, every week.</H2>
        <Intro>I take one client at a time so the work gets real attention.</Intro>
        <Points
          items={[
            {
              icon: "repeat",
              title: "Monthly retainer",
              body: "A set block of hours each week, on a retainer you can stop with 30 days' notice.",
            },
            {
              icon: "video",
              title: "Async first",
              body: "We agree priorities each week, I ship to a branch in your repo, and you get a short walkthrough video with every meaningful change.",
            },
            {
              icon: "target",
              title: "First month",
              body: "One AI feature taken from idea to shipped, or a working prototype you can put in front of users within two weeks.",
            },
            {
              icon: "check",
              title: "A good fit if",
              body: (
                <>
                  You&apos;re a seed to Series A team building a product where AI is the core of the experience, the
                  feature has to earn a user&apos;s trust, not just produce output, and you want someone who ships code,
                  not only mockups.
                </>
              ),
            },
          ]}
        />
        <Prices
          items={[
            {
              value: "$8,500",
              unit: "/ month",
              label: "Retainer. A set block of hours each week, 30 days' notice to stop.",
            },
            { value: "$175", unit: "/ hour", label: "Shorter projects: an audit, a prototype, or one feature." },
          ]}
        />
      </Section>

      <ContactBand
        eyebrow="Talk to me"
        title="Let's talk about your AI feature."
        text="Tell me what you're building and where it's stuck. I'll reply within one business day."
        links={[{ href: "/labnotes", label: "Read the case study" }]}
      />
    </EditorialPage>
  );
}
