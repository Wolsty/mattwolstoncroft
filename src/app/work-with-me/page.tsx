import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudyShell } from "@/components/case-study/CaseStudyShell";
import { FactStrip } from "@/components/case-study/FactStrip";
import { ContactButton } from "@/components/contact/ContactButton";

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

const gap = "mt-[var(--block-gap)]";

export default function WorkWithMe() {
  return (
    <CaseStudyShell
      backHref="/labnotes"
      backLabel="Case study"
      meta={{
        title: "Ship your AI feature",
        status: "Taking one new client",
        metadata: ["Fractional AI product design engineer", "Design and production code", "Monthly retainer", "Remote, Mountain Time"],
      }}
      hero={
        <>
          <p style={{ fontSize: "var(--type-tension)", lineHeight: 1.3, maxWidth: "40rem" }}>
            Your model works. The product around it doesn&apos;t yet. I design the AI feature and ship it in your codebase, so
            there&apos;s no handoff and nothing lost between the mockup and the merge.
          </p>
          <FactStrip
            facts={[
              { value: "1 semester", label: "from idea to an AI product running in a live college course" },
              { value: "2 models", label: "a tutor and a separate judge, split so grading stays fair" },
              { value: "End to end", label: "interaction design, front end and the AI layer, by one person" },
              { value: "Evals", label: "a replay harness that tests the AI against real conversations" },
            ]}
          />
        </>
      }
    >
      <h2 className="font-heading mt-0">The problem I solve</h2>
      <p>
        Getting an AI feature from a promising demo to something people trust is mostly design and front-end work. What does
        the product say when the model is unsure? How does a user correct it? What happens when it&apos;s wrong, and who
        notices? Most teams answer those questions late, with an engineer doing the design or a designer handing off files that
        never quite get built.
      </p>
      <p>I close that gap. I make the design calls and write the code that ships them.</p>

      <h2 className={`font-heading ${gap}`}>What I do</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>AI interaction design.</strong> Conversation flows, how the product signals confidence and uncertainty,
          human review and correction, guardrails, and what happens when the model fails.
        </li>
        <li>
          <strong>Production front end.</strong> React, Next.js and TypeScript, in your repo, following your patterns and design
          system.
        </li>
        <li>
          <strong>The AI layer behind the screen.</strong> Prompt chains, retrieval, streaming responses, and model calls split
          by job so each one can be tested on its own.
        </li>
        <li>
          <strong>Evals for the experience.</strong> Replaying real conversations against the live feature, with negative
          controls, so a prompt change that quietly breaks the product gets caught before release.
        </li>
      </ul>

      <h2 className={`font-heading ${gap}`}>Proof</h2>
      <p>
        I co-founded <Link href="/labnotes" className="underline">LabNotes.ai</Link>, an AI tutor for college chemistry where the
        instructor controls how much help the tutor gives, assignment by assignment. I designed and built the AI experience end
        to end: the instructor controls, the student tutor, a separate grading model, the faculty insights dashboards and an
        assistant for professors. It ran in a live college course this fall.
      </p>
      <p>
        <Link href="/llm-judge" className="underline">Teaching a machine to grade fairly</Link> is the engineering side: how the
        grader went wrong, the eval harness that caught it, and what I&apos;d do first next time.
      </p>

      <h2 className={`font-heading ${gap}`}>How it works</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>A set block of hours each week</strong>, on a monthly retainer you can stop with 30 days&apos; notice.
        </li>
        <li>
          <strong>Async first.</strong> We agree priorities each week, I ship to a branch in your repo, and you get a short
          walkthrough video with every meaningful change.
        </li>
        <li>
          <strong>First month:</strong> one AI feature taken from idea to shipped, or a working prototype you can put in front
          of users within two weeks.
        </li>
        <li>
          <strong>$8,500 a month</strong> for the retainer, or <strong>$175 an hour</strong> for shorter projects. I take one
          client at a time so the work gets real attention.
        </li>
      </ul>

      <h2 className={`font-heading ${gap}`}>A good fit if</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>You&apos;re a seed to Series A team building a product where AI is the core of the experience.</li>
        <li>The feature has to earn a user&apos;s trust, not just produce output.</li>
        <li>You want someone who ships code, not only mockups.</li>
      </ul>

      <h2 className={`font-heading ${gap}`}>Talk to me</h2>
      <p>Tell me what you&apos;re building and where it&apos;s stuck. I&apos;ll reply within one business day.</p>
      <div className="mt-6">
        <ContactButton>Get in touch</ContactButton>
      </div>
    </CaseStudyShell>
  );
}
