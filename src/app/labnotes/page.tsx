import type { Metadata } from "next";
import {
  Chips,
  ContactBand,
  Decision,
  EditorialPage,
  Eyebrow,
  H2,
  Hero,
  Intro,
  Points,
  Prose,
  Quote,
  Section,
  Shot,
  Stats,
} from "@/components/editorial/Editorial";

export const metadata: Metadata = {
  title: "LabNotes.ai",
  description:
    "An AI tutor maximally helpful to a single student is often actively harmful to their learning. LabNotes.ai resolves that by putting the instructor in control of how much the tutor helps.",
};

export default function LabNotesPage() {
  return (
    <EditorialPage
      nav={[
        { href: "#context", label: "Context" },
        { href: "#tension", label: "Tension" },
        { href: "#approach", label: "Approach" },
        { href: "#student", label: "Student surface" },
        { href: "#decisions", label: "Decisions" },
        { href: "#shipped", label: "Shipped" },
        { href: "#reflection", label: "Reflection" },
      ]}
      aside={{ href: "/work-with-me", label: "Work with me" }}
    >
      <Hero
        eyebrow="Case study · LabNotes.ai"
        eyebrowIcon="flask"
        title="An AI tutor where the instructor decides how much it helps."
        lead="An AI tutoring and homework platform for higher-ed STEM. I co-founded it and built the AI experience end to end."
      >
        <Chips
          items={["2025–Present", "Co-founder", "Higher-Ed STEM", "Next.js · Anthropic · Postgres · Vercel", "Shipped"]}
        />
        <Shot
          src="/images/case-studies/labnotes/marketing-site.png"
          alt="LabNotes.ai marketing site: hero reading “Learn it for real.” over a student working in a library."
          caption="LabNotes.ai: the product site, launched ahead of the Fall 2026 pilot."
          width={2800}
          height={1575}
          priority
        />
      </Hero>

      <Section id="context">
        <Eyebrow icon="book">Context</Eyebrow>
        <H2>Homework that was technically correct but conceptually hollow.</H2>
        <Prose>
          <p>
            LabNotes.ai is an AI-powered tutoring and homework platform for higher-ed STEM. I co-founded it with a
            chemistry professor at Carroll College who has fourteen years of classroom teaching behind her. She has been
            at the front of the room while generative AI quietly rewrote what homework meant in her course.
          </p>
          <p>
            She started seeing it a couple of years ago: homework that was technically correct but conceptually hollow.
            Right answers, arrived at through shortcuts that skipped the thinking entirely. The pattern wasn&apos;t
            local to her classroom, and the response across higher ed was defensive. Ban AI. Rewrite syllabi. Add
            proctoring. Build walls.
          </p>
          <p>
            My co-founder&apos;s frame was different. Preventing students from using AI is a losing battle, and it
            doesn&apos;t prepare them for a world where these tools are everywhere. The real question is not how to stop
            students from using AI. It is how to make AI actually help them learn. LabNotes.ai is our answer to that
            question. Students work through problems inside a tutor that escalates support in graduated steps instead of
            handing over solutions. Faculty get a read on where the class is actually struggling, which students need
            outreach, and, critically, which students are working with the tutor honestly versus trying to extract
            answers from it.
          </p>
        </Prose>
      </Section>

      <Section id="tension" tone="dark" grid>
        <Eyebrow icon="target">Tension</Eyebrow>
        <Prose>
          <p>The entire product lives inside one unresolvable-looking problem:</p>
        </Prose>
        <Quote>
          An AI tutor that is maximally helpful to a single student is often actively harmful to that student&apos;s
          learning.
        </Quote>
        <Prose>
          <p>
            The more fluently the model answers, the less the student has to think. The more friction we add to protect
            pedagogical integrity, the more the tutor feels like an obstacle, and the more students bounce to ChatGPT in
            another tab.
          </p>
          <p>
            This isn&apos;t a UX polish problem. It&apos;s the central design question of AI in education, and every
            surface of LabNotes.ai had to take a position on it.{" "}
            <em>&ldquo;Solving the fundamental tension between helpfulness and pedagogical integrity&rdquo;</em> became
            the line I used internally for every scope decision. If a feature didn&apos;t move us along that axis, it
            got cut.
          </p>
        </Prose>
      </Section>

      <Section id="approach" tone="gray" grid>
        <Eyebrow icon="layers">Approach</Eyebrow>
        <H2>A system of trust boundaries, not a single tutor persona.</H2>
        <Prose>
          <p>
            I architected the AI experience layer as a system of <strong>trust boundaries</strong> rather than a single
            &ldquo;tutor&rdquo; persona. Three things compose together:
          </p>
        </Prose>
        <Points
          cols={3}
          items={[
            {
              icon: "layers",
              title: "Graduated assistance, not graduated difficulty",
              body: (
                <>
                  The tutor does not get harder as the student advances. It gets <em>less directive</em>. Early in a
                  problem, the AI confirms the student&apos;s understanding of what the question is actually asking.
                  Midway through, it asks targeted probes. Near the end, it reveals working only if the student has
                  demonstrated enough of the structure on their own. Students feel a tutor that trusts them more over
                  time, not one that gives up on them.
                </>
              ),
            },
            {
              icon: "gauge",
              title: "Escalation logic that reads behavior, not sentiment",
              body: (
                <>
                  Most &ldquo;adaptive AI&rdquo; tutors adjust tone based on frustration. That&apos;s the wrong signal:
                  a frustrated student who is thinking hard should be encouraged to keep going, not bailed out. Our
                  escalation logic reads <em>pattern of engagement</em> instead: how long the student has spent, whether
                  their questions are getting more specific or more evasive, whether they&apos;ve re-read the material,
                  whether they&apos;re asking the tutor to do the work versus asking it to help them check their work.
                  The model&apos;s behavior shifts on those signals, not on &ldquo;seems upset.&rdquo;
                </>
              ),
            },
            {
              icon: "shield",
              title: "A faculty layer that makes the tutor accountable to the course",
              body: (
                <>
                  The tutor is not a black box between the student and the platform. Everything it does is visible to
                  the instructor through a structured Insights layer: which problems the class is struggling on, which
                  students are quietly falling behind, and (the screen I&apos;m proudest of) an Integrity view that
                  flags interactions that look like the tutor is being used to extract answers rather than understand
                  them. The integrity flags aren&apos;t punitive. They&apos;re designed to surface exactly the kind of
                  student conversation a professor would want to have in office hours.
                </>
              ),
            },
          ]}
        />
        <Shot
          src="/images/case-studies/labnotes/ai-insights-struggles.png"
          alt="LabNotes.ai AI Insights, Struggles tab ranking problems by struggle score, time-to-solve, and completion rate."
          caption="AI Insights, Struggles: the hardest problems by struggle score, time-to-solve, and completion rate."
        />
      </Section>

      <Section id="student">
        <Eyebrow icon="user">The student surface</Eyebrow>
        <H2>It has to feel like a tutor at 11pm, not like architecture.</H2>
        <Prose>
          <p>
            The three trust boundaries only become real inside the student UI. Graduated assistance, behavior-based
            escalation, and the transparent faculty layer all have to feel like a tutor at 11pm, not like architecture.
            A walk through what the student actually sees.
          </p>
        </Prose>
        <Prose>
          <p>
            The workspace is deliberately quiet. One problem at a time, with the student&apos;s own working and the
            tutor side by side. The frame is &ldquo;you are working on chemistry,&rdquo; not &ldquo;you are using an AI
            product.&rdquo;
          </p>
        </Prose>
        <Shot
          src="/images/case-studies/labnotes/student-problem-view.png"
          alt="LabNotes.ai student problem view: a single problem with the student's working area on one side and the tutor panel on the other."
          caption="The student problem view: one problem at a time, student workspace on the left, tutor on the right."
        />
        <Prose>
          <p>
            The tutor is a conversation, not a command line. It begins with the student&apos;s own reading of the
            question, not with working. That single move, asking first, sets the tone for every turn that follows.
          </p>
        </Prose>
        <Shot
          src="/images/case-studies/labnotes/student-tutor-chat.png"
          alt="LabNotes.ai student tutor chat: the tutor opens by asking the student to articulate their understanding of the problem before offering any working."
          caption="Tutor chat: the tutor opens with the student&rsquo;s own understanding of the question, not with working."
        />
        <Prose>
          <p>
            When the student asks for more help, the response is tagged with the kind of support it is offering: a
            probe, a decomposition, a concept refresher. The student can see how much scaffolding they have used. The
            ladder is visible, which is itself a pedagogical move.
          </p>
        </Prose>
        <Shot
          src="/images/case-studies/labnotes/student-hint-escalation.png"
          alt="LabNotes.ai hint escalation: the tutor offers a graduated hint labeled by its type, with earlier scaffolding preserved in the thread."
          caption="Hint escalation: each level of help is labeled, so the student sees how much scaffolding they have used."
        />
        <Prose>
          <p>
            Post-submission feedback mirrors the faculty view in miniature: what landed, where reasoning drifted, and a
            pointer back to the course material. This is the seed of the student-facing reflection surface referenced in
            the Reflection section below.
          </p>
        </Prose>
        <Shot
          src="/images/case-studies/labnotes/student-feedback.png"
          alt="LabNotes.ai student feedback: a per-problem breakdown of what the student got right, where reasoning drifted, and a pointer back to the relevant course material."
          caption="Student feedback: a per-problem breakdown that points the student back to the material, not just the answer."
        />
      </Section>

      <Section id="decisions" tone="gray">
        <Eyebrow icon="lightbulb">Decisions</Eyebrow>
        <H2>Three hard calls most AI tutors don&apos;t make.</H2>
        <Decision label="Decision 01" title="The instructor decides how much the tutor helps">
          <Prose>
            <p>
              Every AI tutor makes one call over and over: how much help is too much? Most products make it for the
              professor, with a single setting baked into the model. We gave that call back to the person responsible
              for the course.
            </p>
            <p>
              On every assignment the instructor sets three things. The <strong>AI level</strong> (Low, Medium or High)
              decides how much the tutor is allowed to scaffold. The <strong>hint budget</strong> caps how many hints a
              student can draw on each problem. And <strong>milestone grading</strong> (Lenient, Standard or Strict)
              decides how much understanding a student has to show before the tutor credits a step. A low-stakes
              practice set can be generous; a graded problem set before an exam can be strict. The tutor never decides
              on its own to do the student&apos;s thinking for them: when a student keeps struggling, it moves from
              questioning to explaining, but only within the limits the instructor set.
            </p>
            <p>
              What I gave up: a simpler product with one opinionated default. What I gained: the only thing that makes
              the product defensible to a professor. Help and grading are separate controls because they are separate
              decisions, and the instructor owns both. Without that, LabNotes.ai is a slightly more polished ChatGPT,
              and professors would correctly refuse to put it in their syllabus.
            </p>
          </Prose>
        </Decision>
        <Decision label="Decision 02" title="Integrity is a teaching tool, not a surveillance tool">
          <Prose>
            <p>
              There is a version of this product that leans hard on proctoring: session recording, keystroke telemetry,
              plagiarism matching. It probably converts well to administrators.
            </p>
            <p>
              I built the opposite. Integrity in LabNotes.ai is two signals exposed to the <em>instructor</em>, not the
              student: <strong>Minimal Engagement</strong> (the student is prompting the tutor without doing the
              reading) and <strong>Score-Time Mismatch</strong> (the student&apos;s time-on-problem is inconsistent with
              their answer quality, a telltale pattern for outsourced answers being pasted in). Both roll up into a flag
              list the professor can scan in a few seconds before lecture.
            </p>
            <p>
              That framing matters. The flags say &ldquo;this student might need a conversation,&rdquo; not &ldquo;this
              student cheated.&rdquo; Professors have used them for exactly that, and students, after the first week,
              have modulated their own behavior once they understood that the platform is watching the shape of their
              work, not the content of their keystrokes.
            </p>
          </Prose>
          <Shot
            src="/images/case-studies/labnotes/ai-insights-integrity.png"
            alt="LabNotes.ai AI Insights, Integrity tab showing 246 flagged interactions across the first semester cohort, with Minimal Engagement and Score-Time Mismatch as the two primary signals."
            caption="AI Insights, Integrity: 246 flags across the first semester cohort. Minimal Engagement and Score-Time Mismatch are the two signals I shipped first."
          />
        </Decision>
        <Decision
          label="Decision 03"
          title="The professor's “Chat with LabNotes.ai” is its own product, not a settings panel"
        >
          <Prose>
            <p>
              Faculty-facing AI in most edtech is buried: a query box inside an analytics dashboard. I lifted ours into
              its own first-class surface. &ldquo;Chat with LabNotes.ai&rdquo; answers the questions a professor
              actually has on a Sunday night:{" "}
              <em>
                Which students need outreach this week? What problems should I re-cover Monday? Draft a message to the
                students who haven&apos;t submitted.
              </em>
            </p>
            <p>
              This meant building a second RAG-backed agent over the course data: different retrieval, different prompt
              chain, different trust model than the student-facing tutor. It&apos;s the fastest way an instructor gets
              value out of the platform in their first fifteen minutes. It&apos;s also the decision that makes
              LabNotes.ai feel like a product built <em>for</em> teaching, not one that treats teaching as an
              afterthought to the LMS integration.
            </p>
          </Prose>
          <Shot
            src="/images/case-studies/labnotes/chat-with-labnotes.png"
            alt="LabNotes.ai, Chat with LabNotes.ai surface for faculty, with quick-prompt chips for recurring questions and a sample response."
            caption="Chat with LabNotes.ai: the faculty-facing surface, with quick-prompt chips for recurring questions."
          />
        </Decision>
      </Section>

      <Section id="shipped">
        <Eyebrow icon="check">Shipped</Eyebrow>
        <H2>In production on a live course.</H2>
        <Stats
          items={[
            { value: "246", label: "integrity flags surfaced across the first semester cohort" },
            { value: "86%", label: "class average across 37 submissions on the flagship course" },
            { value: "1.6", label: "average hints per problem" },
            { value: "15 min", label: "average time per problem" },
          ]}
        />
        <Prose>
          <p>What&apos;s in production today, with student and faculty use on a live course:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Student tutor:</strong> graduated-assistance conversations over real course problem sets, with the
              escalation logic above running against course-specific context and the professor&apos;s own solutions.
            </li>
            <li>
              <strong>Course Dashboard:</strong> per-course view of problem performance (e.g.,{" "}
              <em>Electron Configuration</em> sitting at 72% vs. <em>Quantum Numbers</em> at 92%) and per-student
              engagement, used by the instructor to prep each class.
            </li>
            <li>
              <strong>AI Insights:</strong> three views over live class behavior:
              <ul className="list-[circle] pl-6 mt-2 space-y-1">
                <li>
                  <em>Struggles:</em> the hardest problems by struggle score, time-to-solve, and completion rate
                </li>
                <li>
                  <em>Integrity:</em> flagged interactions (246 detected across the first semester cohort) with Minimal
                  Engagement and Score-Time Mismatch as the two signals I shipped first
                </li>
                <li>
                  <em>Growth:</em> improvement trajectories over the term
                </li>
              </ul>
            </li>
            <li>
              <strong>Chat with LabNotes.ai (faculty):</strong> agent for professors, with quick-prompt chips for the
              recurring questions (
              <em>Create Problems, Student Check-in, Analyze Performance, Draft Message, Plan Next Class</em>
              ).
            </li>
            <li>
              <strong>Assignments:</strong> drafting, publishing, grading, and submission tracking; currently running
              five assignments on the flagship course at an 86% class average across 37 submissions.
            </li>
          </ul>
        </Prose>
        <Shot
          src="/images/case-studies/labnotes/course-dashboard.png"
          alt="LabNotes.ai Course Dashboard: per-problem performance and per-student engagement for a live chemistry course."
          caption="Course Dashboard: per-problem performance and per-student engagement, used to prep each class."
        />
        <Shot
          src="/images/case-studies/labnotes/assignments.png"
          alt="LabNotes.ai Assignments: five assignments on the flagship course at an 86% class average across 37 submissions."
          caption="Assignments: drafting, publishing, grading, and submission tracking."
        />
        <Shot
          src="/images/case-studies/labnotes/ai-insights-overview.png"
          alt="LabNotes.ai AI Insights Overview: class-level metrics (13 avg messages/problem, 1.6 avg hints/problem, 15 min avg time, 85% class score)."
          caption="AI Insights, Overview: 13 avg messages/problem, 1.6 avg hints/problem, 15 min avg time, 85% class score."
        />
        <Prose>
          <p>
            I built the AI experience layer end-to-end: prompt chains, retrieval, escalation logic, and the full
            front-end surface. My co-founder brought the pedagogical spine: the problem sets, the escalation decisions
            grounded in fourteen years of watching where students actually get stuck, and the faculty network that
            pressure-tested our product thinking. We shipped a production deployment in the first semester of the
            company.
          </p>
        </Prose>
      </Section>

      <Section id="reflection" tone="gray" grid>
        <Eyebrow icon="repeat">Reflection</Eyebrow>
        <H2>Good AI product decisions mostly look like restraint.</H2>
        <Prose>
          <p>If I were starting this tomorrow, I would push harder on two things earlier.</p>
          <p>
            <strong>Instrument the tutor for research from day one.</strong> The escalation logic is the most valuable
            asset in the product, and we&apos;re already sitting on the data to tune it with real learning outcomes. I
            under-invested in the research pipeline because we were in build mode. It should have gone in with the first
            tutor surface.
          </p>
          <p>
            <strong>Give the student their own reflection view.</strong> Right now the Integrity signal is
            faculty-facing. There&apos;s a version of it that is a student-facing progress surface (
            <em>here&apos;s how your thinking has changed across the last six problems</em>) that would be as
            differentiating as the faculty view, and would shift the product from &ldquo;AI tutor with oversight&rdquo;
            to &ldquo;AI tutor that helps you see yourself learn.&rdquo; That&apos;s the next thing I&apos;m building.
          </p>
          <p>
            The meta-lesson of LabNotes.ai is that the good AI product decisions in 2026 mostly look like restraint. The
            market rewards over-helpful models. The actual users (in this domain, professors and serious students)
            reward an AI that knows when not to answer. That asymmetry is where I think most of the remaining
            opportunity in AI UX sits.
          </p>
        </Prose>
      </Section>

      <ContactBand
        eyebrow="Next"
        title="Building an AI feature people have to trust?"
        text="I design AI features and ship them in your codebase. Read how the grader was tested, or get in touch."
        links={[
          { href: "/llm-judge", label: "Teaching a machine to grade fairly" },
          { href: "/work-with-me", label: "Work with me" },
        ]}
      />
    </EditorialPage>
  );
}
