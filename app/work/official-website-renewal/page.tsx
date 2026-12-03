"use client";
import type { ReactNode } from "react";
import FloatingNav from "../../components/floating-nav";
import NextProject from "../../components/next-project";
import CaseStudyHero from "../../components/case-study-hero";
import BeforeAfterSlider from "../../components/before-after-slider";

// Case study: KEWAZO website redesign (Figma: 260808_aumatis › Work-detail · v2)
// Data: Wix Analytics (old site, 2025) vs Framer Analytics (new site, 2026), both 1 Feb – 23 Nov.
// Enquiries compare contact-form submissions only; 2025 newsletter sign-ups (24) are excluded.

const MEDIA = {
  before: "/Project_website_revamp/kewazo-before.jpg", // old Wix homepage
  after: "/Project_website_revamp/kewazo-after.jpg", // new kewazo.com homepage
  results: "/Project_website_revamp/Design%20decisions%201.mp4", // customer results section
  buttons: "/Project_website_revamp/Design%20decisions%203.mp4",
  specs: "/Project_website_revamp/Design%20decisions%204-web.mp4", // key features tabs
  landingFlow: "/Project_website_revamp/Design%20decisions%201.avif", // hero → product → case study
  chevron: "/Project_website_revamp/chevron-walkthrough.mp4",
  caseGrid: "/Project_website_revamp/case-studies-grid.jpg",
};
const BA = "/Project_website_revamp/ba/";

const label = "text-[12.8px] leading-[19.2px] tracking-[-0.25px] text-[#576779]";
const sectionLabel = "text-[14px] font-medium leading-[19.2px] tracking-[-0.25px] text-[#576779]";
const headline =
  "text-[26px] sm:text-[32px] font-semibold leading-[1.3] tracking-[-0.25px] text-[#181818] [text-box-trim:trim-both] [text-box-edge:cap_alphabetic]";
const sideHeadline =
  "text-[20px] lg:text-[22px] font-medium leading-[1.35] tracking-[-0.25px] text-[#181818] text-balance";
const body = "text-[17px] sm:text-[20px] leading-[1.5] tracking-[-0.25px] text-[#181818]";
const chip = "rounded-full bg-black/60 px-[10px] py-1 text-[12px] font-semibold text-white";

// React doesn't render `muted` into the HTML, so browsers can block autoplay — set it in JS
function autoplayMuted(v: HTMLVideoElement | null) {
  if (!v) return;
  v.muted = true;
  v.play().catch(() => {});
}

/**
 * Section: label + headline on the left third (they stick while the section scrolls by),
 * text / result / media on the right two thirds.
 */
function Block({
  id,
  title,
  heading,
  children,
  result,
  media,
}: {
  id?: string;
  title: string;
  heading?: string;
  children?: ReactNode;
  result?: ReactNode;
  media?: ReactNode;
}) {
  return (
    <section id={id} className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 py-6 w-full scroll-mt-28">
      <div className="md:col-span-3">
        <div className="md:sticky md:top-28 flex flex-col gap-5">
          <h2 className={sectionLabel}>{title}</h2>
          {heading && <h3 className={sideHeadline}>{heading}</h3>}
        </div>
      </div>
      <div className="md:col-span-9 flex flex-col gap-6 md:gap-8 min-w-0">
        {children && <div className={`${body} flex flex-col gap-4 max-w-[820px]`}>{children}</div>}
        {result && <p className={`${headline} max-w-[820px]`}>{result}</p>}
        {media && <div className="flex flex-col gap-4 w-full mt-2">{media}</div>}
      </div>
    </section>
  );
}

/** One line under a screen, image or video: what to look at */
function Caption({ children }: { children: ReactNode }) {
  return <p className="text-[14px] leading-[1.5] tracking-[-0.2px] text-[#576779] max-w-[820px] -mt-1">{children}</p>;
}

function Video({ src, alt, aspect = "aspect-[16/9]" }: { src: string; alt: string; aspect?: string }) {
  return (
    <div className={`relative w-full ${aspect} rounded-[16px] overflow-hidden border border-[#d4def5] bg-[#1b1b1c]`}>
      <video ref={autoplayMuted} src={src} autoPlay muted loop playsInline aria-label={alt} className="absolute inset-0 w-full h-full object-cover" />
    </div>
  );
}

/** Before → After in two short lines, side by side */
function BeforeAfterText({ before, after }: { before: ReactNode; after: ReactNode }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
      <div className="flex flex-col gap-2 p-6 rounded-[16px] bg-[#f5f7fb]">
        <p className={sectionLabel}>Before</p>
        <p className="text-[16px] sm:text-[17px] leading-[1.45] tracking-[-0.25px] text-[#576779]">{before}</p>
      </div>
      <div className="flex flex-col gap-2 p-6 rounded-[16px] bg-[#d9f0f1] border-[1.2px] border-[#058b8c]">
        <p className={`${sectionLabel} !text-[#058b8c]`}>After</p>
        <p className="text-[16px] sm:text-[17px] leading-[1.45] tracking-[-0.25px] text-[#181818]">{after}</p>
      </div>
    </div>
  );
}

function PairShot({ tag, src, alt }: { tag: string; src: string; alt: string }) {
  return (
    <figure className="relative min-w-0 aspect-[16/10] rounded-[16px] overflow-hidden border border-[#e6e9ed] bg-[#f5f7fb] m-0">
      <img src={src} alt={alt} loading="lazy" className="w-full h-full object-cover object-top" />
      <figcaption className={`absolute bottom-3 left-3 ${chip}`}>{tag}</figcaption>
    </figure>
  );
}

function ShotPair({ before, after }: { before: { src: string; alt: string }; after: { src: string; alt: string } }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <PairShot tag="Before" {...before} />
      <PairShot tag="After" {...after} />
    </div>
  );
}

// ── Headline numbers ──
const METRICS: { value: string; name: string; sub: string; flat?: boolean }[] = [
  { value: "+62%", name: "Inbound enquiries", sub: "168 → 272" },
  {
    value: "1.30%",
    name: "Enquiries per homepage visitor (user)",
    sub: "Up from 1.04% (counted on homepage visitors (users), because most of the new traffic went to news and career pages)",
  },
  { value: "60%", name: "Homepage bounce", sub: "No change from 2025", flat: true },
];

function Metrics() {
  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 p-6 sm:p-8 rounded-[16px] bg-[#f5f7fb] w-full">
        {METRICS.map((m) => (
          <div key={m.name} className="flex flex-col gap-2">
            <p className={`text-[40px] sm:text-[52px] font-bold leading-[1.1] tracking-[-1px] ${m.flat ? "text-[#576779]" : "text-[#181818]"}`}>{m.value}</p>
            <p className="text-[16px] sm:text-[17px] font-semibold tracking-[-0.25px] text-[#181818]">{m.name}</p>
            <p className="text-[14px] leading-[1.45] tracking-[-0.2px] text-[#576779]">{m.sub}</p>
          </div>
        ))}
      </div>
      <Caption>Based on 10 months of website analytics, year over year: Feb – Nov 2025 on the old Wix site vs Feb – Nov 2026 on the new Framer site.</Caption>
    </div>
  );
}

const SECTIONS = [
  { id: "problem", t: "Problem" },
  { id: "decisions", t: "Design decisions" },
  { id: "impact", t: "Results" },
  { id: "reflection", t: "Reflection" },
];

function JumpLinks() {
  return (
    <nav aria-label="On this page" className="flex flex-wrap items-center gap-2 w-full">
      <span className={`${label} mr-2`}>On this page</span>
      {SECTIONS.map((sec) => (
        <a
          key={sec.id}
          href={`#${sec.id}`}
          className="rounded-full border border-[#d4def5] px-3 py-[6px] text-[14px] tracking-[-0.2px] text-[#181818] hover:bg-[#f5f7fb] transition-colors"
        >
          {sec.t}
        </a>
      ))}
    </nav>
  );
}

// ── 100 homepage users (waffle 10×10) ──
const VISITORS = [
  { n: 61, cell: "#eaedf3", key: "#e2e5f1", label: "Left without clicking anything", short: "Left" },
  { n: 16, cell: "#2b3037", key: "#2b3037", label: "Went to About company", short: "About company", note: "41% of those who stayed (16/39)" },
  { n: 3, cell: "#1ea7a6", key: "#1ea7a6", label: "Went to Case studies", short: "Case studies", note: "9% of those who stayed (9/39), where the strongest proof lived" },
  { n: 20, cell: "#bad1d4", key: "#bad1d4", label: "Went elsewhere", short: "Elsewhere" },
];

function UsersWaffle() {
  // Donut ring: r = 40 in a 100×100 box, slices clockwise from 12 o'clock with thin gaps
  const R = 40;
  const C = 2 * Math.PI * R;
  const GAP = 0.6; // % of the ring left empty between slices
  const slices = VISITORS.map((v, i) => {
    const before = VISITORS.slice(0, i).reduce((sum, x) => sum + x.n, 0);
    const mid = ((before + v.n / 2) / 100) * Math.PI * 2;
    return {
      ...v,
      dash: `${(Math.max(v.n - GAP, 0.4) / 100) * C} ${C}`,
      offset: -((before + GAP / 2) / 100) * C,
      x: Math.sin(mid),
      y: -Math.cos(mid),
    };
  });
  const LABEL_R = 122; // px from the centre; ring radius is 110px
  return (
    <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 p-6 rounded-[16px] border border-[#d4def5] bg-white w-full">
      <div className="relative w-full max-w-[400px] md:w-[400px] h-[300px] sm:h-[320px] shrink-0">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[200px] sm:size-[220px]">
          <svg
            viewBox="0 0 100 100"
            className="size-full -rotate-90"
            role="img"
            aria-label="16,083 homepage users (Feb–Nov 2025): 61% left without clicking, 16% went to About company, 3% went to Case studies, 20% went elsewhere"
          >
            {slices.map((sl) => (
              <circle key={sl.label} cx="50" cy="50" r={R} fill="none" stroke={sl.cell} strokeWidth="6" strokeDasharray={sl.dash} strokeDashoffset={sl.offset} />
            ))}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <p className="text-[36px] font-semibold leading-none tracking-[-1px] text-[#181818]">16,083</p>
            <p className="mt-2 text-[12px] leading-[1.3] text-[#576779]">homepage users</p>
          </div>
        </div>
        {/* Short titles around the ring */}
        {slices.map((sl) => (
          <div
            key={sl.label}
            className={`hidden sm:flex absolute flex-col max-w-[130px] ${sl.x >= 0 ? "items-start text-left" : "items-end text-right"}`}
            style={{
              left: `calc(50% + ${sl.x * LABEL_R}px)`,
              top: `calc(50% + ${sl.y * LABEL_R}px)`,
              transform: `translate(${sl.x >= 0 ? "0" : "-100%"}, -50%)`,
            }}
          >
            <p className="text-[22px] font-semibold leading-none text-[#181818]">{sl.n}%</p>
            <p className="mt-1 text-[12px] leading-[1.3] text-[#576779]">{sl.short}</p>
          </div>
        ))}
      </div>

      {/* Details */}
      <div className="flex flex-col gap-4 flex-1 w-full min-w-0 pt-5 md:pt-0 md:pl-8 border-t md:border-t-0 md:border-l border-[#eef1f6]">
        <p className="text-[14px] font-medium text-[#576779]">Percentage</p>
        {VISITORS.map((v) => (
          <div key={v.label} className="flex items-start gap-3">
            <span className="size-3 mt-[6px] rounded-[3px] shrink-0" style={{ background: v.key }} />
            <div className="flex flex-col gap-[2px] flex-1 min-w-0">
              <p className="text-[16px] font-medium text-[#181818]">{v.label}</p>
              {v.note && <p className="text-[13px] tracking-[-0.32px] text-[#576779]">{v.note}</p>}
            </div>
            <p className="text-[22px] font-semibold text-[#181818] shrink-0">{v.n}%</p>
          </div>
        ))}
      </div>
    </div>
  );
}


// ── Homepage order, old → new ──
const OLD_HOME = [
  { t: `Mission headline + "Let's talk" + customer-logo-wall` },
  { t: "Product intro" },
  { t: `"Pick your site type" × 2 buttons` },
  { t: "Availability (Europe, North America)", dim: true },
  { t: "Industrial / Commercial markets teasers" },
  { t: "One customer quote" },
  { t: "Social links", dim: true },
  { t: "Footer + newsletter", dim: true },
];
const NEW_HOME = [
  { t: "What we sell in one line + a customer-logo-wall" },
  { t: "Product intro" },
  { t: "Customer results with ROI", hi: true },
  { t: "3 main offerings: robot, utilisation data, after-service" },
  { t: "Value for each stakeholder" },
  { t: "Testimonials" },
  { t: "News and Blog" },
  { t: "Contact form, put into the bottom of every page", hi: true },
  { t: "Footer, Social links" },
];

function IAColumn({ title, items }: { title: string; items: { t: string; dim?: boolean; hi?: boolean }[] }) {
  return (
    <div className="flex flex-col gap-[6px] flex-1 min-w-0">
      <p className="text-[15px] font-semibold text-[#181818]">{title}</p>
      {items.map((it) => (
        <div
          key={it.t}
          className={`rounded-[10px] px-3 py-[9px] text-[14px] ${
            it.hi
              ? "bg-[#d9f0f1] border-[1.2px] border-[#058b8c] text-[#181818]"
              : it.dim
                ? "bg-[#f5f6f9] border border-[#f2f6f7] text-[#576779]"
                : "bg-white border border-[#f2f6f7] text-[#181818]"
          }`}
        >
          {it.t}
        </div>
      ))}
    </div>
  );
}

const QUESTIONS = ["What is it?", "Does it work for companies like mine?", "What exactly do I get?", "How do I talk to someone?"];

// ── CTA system, before ──
const OLD_BUTTONS = [
  { t: "Let's talk", bg: "#43c0c4", fg: "#fff" },
  { t: "Request a demo", bg: "#111", fg: "#fff" },
  { t: "LIFTBOT for Industrial Plants", bg: "#c8d7de", fg: "#454b5b" },
  { t: "Project report", bg: "#454b5b", fg: "#fff" },
  { t: "Learn more →", bg: "#2a2d33", fg: "#fff" },
];

// ── Results ──
const RESULTS = [
  { m: "Inbound enquiries", old: "168", now: "272", d: "+62%", up: true },
  { m: "Enquiries per homepage visitor (user)", old: "1.04%", now: "1.30%", d: "+24%", up: true },
  { m: "Average session time", old: "2m 53s", now: "3m 58s", d: "+38%", up: true },
  { m: "Homepage bounce", old: "60.9%", now: "60.1%", d: "Flat" },
];

// ── Reflection ──
const LEARNINGS = [
  {
    t: "The bounce rate didn't change.",
    d: "The redesign helped people (users) who scrolled, but six in ten visitors (users) still leave the homepage without clicking. Next, I'd A/B test different hero messages to see what keeps them.",
  },
  {
    t: "Set up measurement before switching platforms.",
    d: "Moving from Wix to Framer reset our analytics. When I later rebuilt a fair comparison, I noticed my first headline figure had counted newsletter sign-ups as enquiries. Next time, I'll decide on the key metric and set up form tracking before launch.",
  },
  {
    t: "Reading the numbers well takes a team.",
    d: "Visitors (users) doubled in 2026, mostly because of investment news, a trade show, ads and job openings. I designed the pages they landed on, but I didn't bring them there, so I only credit the redesign with what happened after people (users) arrived. Working this out on my own showed me how much better the work gets with marketing and a data-minded PM in the room. Next, I want to join a more structured team where I can see the bigger picture and add design expertise to it.",
  },
];

export default function OfficialWebsiteRenewal() {
  return (
    <>
      <FloatingNav />
      <main className="bg-white text-[#181818] min-h-screen">
        {/* Hero media — same image as the previous page's Next project card */}
        <CaseStudyHero href="/work/official-website-renewal" alt="KEWAZO website mockup" />

        <div className="flex flex-col gap-20 items-center px-5 sm:px-[40px] pt-20 w-full">
          {/* Title */}
          <div className="flex flex-col gap-12 w-full">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
              <div className="md:col-span-9 flex flex-col gap-4 max-w-[820px]">
                <h1 className="text-[38px] sm:text-[52px] font-bold leading-[1.1] tracking-[-1px] text-[#181818] text-balance">
                  Website revamp
                </h1>
                <p className="text-[24px] sm:text-[32px] font-semibold leading-[1.25] tracking-[-0.5px] text-[#576779] text-balance">
                  Redesigning KEWAZO&apos;s website around one question:
                  <br />
                  Can users trust this company?
                </p>
              </div>
            </div>

            {/* Project profile */}
            <div className="grid grid-cols-2 md:grid-cols-12 gap-x-6 md:gap-x-8 gap-y-8 w-full text-[14px] leading-[1.5] tracking-[-0.25px] text-[#181818]">
              <div className="md:col-span-3 flex flex-col">
                <div className="flex flex-col gap-3 items-start">
                  <p className={label}>Delivered</p>
                  <a
                    href="https://www.kewazo.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center h-12 px-4 rounded-[4px] bg-[rgba(223,225,227,0.5)] hover:bg-[rgba(223,225,227,0.85)] transition-colors text-[16px] font-semibold tracking-[-0.25px] text-[#181818]"
                  >
                    Official website
                  </a>
                </div>
              </div>
              <div className="md:col-span-3 flex flex-col gap-3">
                <p className={label}>Scope</p>
                <p>
                  Analytics audit<br />Information architecture<br />Every page and template<br />Visual system and Framer build<br />Photo, video and visual materials edit
                </p>
              </div>
              <div className="md:col-span-3 flex flex-col gap-3">
                <p className={label}>Duration</p>
                <p>5 months<br />(2025 Sep - 2026 Jan)</p>
              </div>
              <div className="md:col-span-3 flex flex-col gap-3">
                <p className={label}>Role</p>
                <p>Sole designer, built in Framer</p>
              </div>
            </div>
          </div>

          {/* Story */}
          <div className="flex flex-col gap-14 pb-16 w-full">
            <div className="grid grid-cols-1 md:grid-cols-12 md:gap-8">
              <p className={`${body} md:col-span-8`}>
                KEWAZO is a B2B startup combining SaaS and robotics to help refineries, chemical plants and construction contractors move heavy equipment. In B2B, a company website is often the first place of evaluation for both a product and the company behind it. The redesign began with my hunch that the existing website was costing us leads. There was no PM or brief. I initiated the project, and led it from concept to launch end-to-end.
              </p>
            </div>

            <div className="flex flex-col gap-6 w-full">
              <Metrics />
              <JumpLinks />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 md:gap-8">
              <div className="md:col-start-3 md:col-span-8 flex flex-col gap-4">
                <BeforeAfterSlider
                  before={MEDIA.before}
                  after={MEDIA.after}
                  beforeAlt="Old homepage hero: Improving the lives of workers worldwide, with a Let's talk button"
                  afterAlt="New homepage hero: Robotics and AI for industrial maintenance and construction, with LIFTBOT carrying material and customer logos"
                />
                <p className="text-[14px] leading-[1.5] tracking-[-0.2px] text-[#576779] text-center">Drag to compare the old and new homepage.</p>
              </div>
            </div>

            {/* Problem */}
            <Block
              id="problem"
              title="Problem definition"
              heading="Visitors (users) were looking for proof, but it was buried two clicks deep."
              media={
                <div className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { v: "98%", d: "of visitors (users) were there for the first time." },
                      { v: "61%", d: "of homepage visitors (users) left without clicking anything." },
                      { v: "9%", d: "of those who stayed opened Case studies, while 41% went to About." },
                    ].map((s) => (
                      <div key={s.v} className="flex flex-col gap-2 p-6 rounded-[16px] bg-[#f5f7fb]">
                        <p className="text-[36px] font-semibold leading-none tracking-[-1px] text-[#181818]">{s.v}</p>
                        <p className="text-[15px] leading-[1.45] tracking-[-0.2px] text-[#576779]">{s.d}</p>
                      </div>
                    ))}
                  </div>
                  <UsersWaffle />
                  <Caption>Old site analytics, Feb – Nov 2025.</Caption>
                </div>
              }
            >
              <p>I reviewed the old site&apos;s analytics and discussed with the CEO to define the one question the website had to answer:</p>
              <p className={`${headline} my-2`}>&ldquo;Can users trust this company?&rdquo;</p>
              <p>Potential sales leads (users) usually check the website before they get in touch. But we were not sure whether the old website gave them enough reason to trust us.</p>
              <p>After checking the user tracking data, I walked every page as a first-time user would.</p>
            </Block>

            {/* Decision 1 */}
            <Block
              id="decisions"
              title="Design decisions (1)"
              heading="Answer a potential lead's (user's) questions in the order they come up."
              media={
                <>
                  <BeforeAfterText
                    before="The page opened with a mission statement and asked visitors (users) to pick a site type before showing any product or proof."
                    after="Each section answers the next question a potential lead (user) is likely to have."
                  />
                  <ol className="grid grid-cols-1 sm:grid-cols-4 gap-3 list-none p-0 m-0 mt-2">
                    {QUESTIONS.map((q, i) => (
                      <li key={q} className="flex flex-col gap-3 p-5 rounded-[16px] border border-[#d4def5] bg-white">
                        <span className={`${sectionLabel} !text-[#1271C4]`}>{i + 1}</span>
                        <span className="text-[17px] font-semibold leading-[1.3] tracking-[-0.25px] text-[#181818]">{q}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="flex flex-col md:flex-row gap-5 items-stretch md:items-start p-6 rounded-[16px] bg-[#f5f7fb] mt-2">
                    <IAColumn title="Old homepage" items={OLD_HOME} />
                    <p className="self-center text-[24px] text-[#576779] rotate-90 md:rotate-0">→</p>
                    <IAColumn title="New homepage" items={NEW_HOME} />
                  </div>
                  <div className="rounded-[16px] overflow-hidden bg-[#14172a]">
                    <img src={MEDIA.landingFlow} alt="Landing page flow: hero section with customer logos, product, then case study results" loading="lazy" className="w-full h-auto block" />
                  </div>
                  <Caption>Read top to bottom, the new homepage explains what KEWAZO sells, shows the product, then backs it up with customer results.</Caption>
                </>
              }
            />

            {/* Decision 2 */}
            <Block
              title="Design decisions (2)"
              heading="Put customer results before product features."
              result="→ 2m 18s average time on the new Chevron case study, against a 1m 30s target"
              media={
                <>
                  <BeforeAfterText
                    before="Customer results were on a separate Case studies page, and few people (users) opened it."
                    after="Results now sit right under the hero, grouped by job type, with one headline number per card."
                  />
                  <ShotPair
                    before={{ src: `${BA}ba-before-proof.jpg`, alt: "Old section: Industrial plants and Commercial sites banners with Learn more links" }}
                    after={{ src: `${BA}ba-after-proof.jpg`, alt: "New section: Immediate gains, Chevron $988,240, Dow 1/3, Kiewit 22%" }}
                  />
                  <Video src={MEDIA.results} alt="New homepage section: customer results for turnarounds, maintenance and capital projects" aspect="aspect-[1920/1276]" />
                  <Caption>Results are grouped by job type: turnarounds, maintenance and capital projects.</Caption>
                  <Video src={MEDIA.chevron} alt="Scrolling through the Chevron case study page: headline result, crane vs LIFTBOT cost comparison, then the enquiry form" aspect="aspect-[16/10]" />
                  <Caption>The Chevron case study opens with the headline result, compares crane and LIFTBOT costs, and ends with an enquiry form.</Caption>
                </>
              }
            />

            {/* Decision 3 */}
            <Block
              title="Design decisions (3)"
              heading="Make it easier to get in touch."
              media={
                <>
                  <BeforeAfterText
                    before="Contact was on its own page, the footer only offered a newsletter, and five button styles competed for attention."
                    after="Every page ends with an enquiry form and a named contact person. Buttons come in three tiers, depending on how much they ask of the visitor (user)."
                  />
                  <ShotPair
                    before={{ src: `${BA}ba-before-contact.jpg`, alt: "Old footer with newsletter sign-up" }}
                    after={{ src: `${BA}ba-after-contact.jpg`, alt: "New contact form: Add LIFTBOT to your site, with a business development contact" }}
                  />
                  <div className="flex flex-col lg:flex-row gap-5 items-stretch lg:items-center w-full">
                    <div className="flex flex-col gap-4 p-[18px] rounded-[16px] border border-[#e2e5f1] bg-white lg:w-[220px] lg:h-[261px] shrink-0">
                      <p className={`w-fit ${chip}`}>Before</p>
                      <div className="flex flex-wrap gap-2">
                        {OLD_BUTTONS.map((b) => (
                          <span key={b.t} className="px-[11px] py-[9px] rounded-[3px] text-[12px] font-semibold whitespace-nowrap" style={{ background: b.bg, color: b.fg }}>
                            {b.t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="self-center text-[24px] text-[#576779] rotate-90 lg:rotate-0">→</p>
                    <div className="relative flex-1 min-w-0 aspect-[16/9] lg:aspect-auto lg:h-[261px] rounded-[16px] overflow-hidden bg-[#1c1c1c]">
                      <video ref={autoplayMuted} src={MEDIA.buttons} autoPlay muted loop playsInline aria-label="New three-tier button system with hover motion" className="absolute inset-0 w-full h-full object-cover" />
                      <p className={`absolute bottom-3 left-3 ${chip}`}>After</p>
                    </div>
                  </div>
                  <Caption>Five button styles became three tiers. Each tier also has its own hover motion, so the hierarchy holds up on interaction too.</Caption>
                </>
              }
            />

            {/* Also shipped */}
            <Block
              title="Also shipped"
              heading="Smaller pieces that support the same goal."
              media={
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex flex-col gap-3">
                    <Video src={MEDIA.specs} alt="Key features section: tabs for lifting capacity, battery power, remote control, footprint and safety system" aspect="aspect-[4/3]" />
                    <p className="text-[16px] font-semibold tracking-[-0.25px] text-[#181818]">LIFTBOT specs in one tabbed section</p>
                    <p className="text-[14px] leading-[1.5] text-[#576779] -mt-2">Capacity, battery, remote control, footprint and safety, all in one place instead of spread down the page.</p>
                  </div>
                  <div className="flex flex-col gap-3">
                    <div className="w-full aspect-[4/3] rounded-[16px] overflow-hidden border border-[#d4def5] bg-[#1b1b1c]">
                      <img src={MEDIA.caseGrid} alt="Case studies page: customer project cards, each led by one ROI number" loading="lazy" className="w-full h-full object-cover object-top" />
                    </div>
                    <p className="text-[16px] font-semibold tracking-[-0.25px] text-[#181818]">A case studies page that leads with results</p>
                    <p className="text-[14px] leading-[1.5] text-[#576779] -mt-2">Video slideshows that lead with ROI, plus detailed reports on DocSend so sales can capture leads.</p>
                  </div>
                  <div className="flex flex-col gap-3">
                    <div className="w-full aspect-[4/3] rounded-[16px] bg-[#f5f7fb] p-6 flex flex-col justify-end gap-2">
                      <p className="text-[40px] sm:text-[52px] font-bold leading-[1.1] tracking-[-1px] text-[#181818]">1.5K</p>
                      <p className="text-[14px] leading-[1.45] text-[#576779]">visitors (users) to the most-read news page of 2026</p>
                    </div>
                    <p className="text-[16px] font-semibold tracking-[-0.25px] text-[#181818]">Investment announcement visuals</p>
                    <p className="text-[14px] leading-[1.5] text-[#576779] -mt-2">Announcing the investment from Chevron Technology Ventures and Asahi Kasei.</p>
                  </div>
                </div>
              }
            />

            {/* Results */}
            <Block
              id="impact"
              title="Results"
              heading="Enquiries went up, but the bounce rate didn't move."
              media={
                <div className="flex flex-col gap-6 w-full">
                  <div className="w-full overflow-x-auto">
                    <table className="w-full min-w-[560px] border-collapse table-fixed">
                      <thead>
                        <tr className="bg-[#f5f7fb] text-[13px] font-medium text-[#576779]">
                          <th className="text-left font-medium px-4 py-3 w-[34%]">Metric</th>
                          <th className="text-right font-medium px-4 py-3 w-[20%]">2025 · old</th>
                          <th className="text-right font-medium px-4 py-3 w-[20%]">2026 · new</th>
                          <th className="text-left font-medium px-4 py-3 pl-8 w-[26%]">Change</th>
                        </tr>
                      </thead>
                      <tbody>
                        {RESULTS.map((r) => (
                          <tr key={r.m} className="border-b border-[#d4def5] text-[#181818]">
                            <td className="px-4 py-3 text-[16px]">{r.m}</td>
                            <td className="px-4 py-3 text-[20px] text-right">{r.old}</td>
                            <td className="px-4 py-3 text-[20px] text-right">{r.now}</td>
                            <td className={`px-4 py-3 pl-8 text-[20px] ${r.up ? "font-semibold text-[#058b8c]" : ""}`}>{r.d}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <p className="py-[10px] text-[14px] leading-[1.5] text-[#576779]">
                      Feb – Nov 2025 on the old Wix site vs Feb – Nov 2026 on the new Framer site. Enquiries are contact-form submissions only. The 24 newsletter sign-ups from 2025 are left out because the new site has no newsletter.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 p-6 sm:p-8 rounded-[16px] bg-[#f5f7fb]">
                    <p className={`${sectionLabel} !text-[#1271C4]`}>Not all of the growth came from the redesign</p>
                    <p className="text-[16px] sm:text-[17px] leading-[1.5] tracking-[-0.25px] text-[#181818] max-w-[760px]">
                      In 2026 KEWAZO also had investment news, a trade show, ad campaigns and more job openings. Total traffic roughly doubled, and most of it went to news and career pages. That&apos;s why I measure conversion on homepage visitors (users), who are the most likely to become sales leads.
                    </p>
                  </div>
                </div>
              }
            />

            {/* Reflection */}
            <Block
              id="reflection"
              title="Reflection"
              media={
                <ol className="flex flex-col gap-10 list-none p-0 m-0 max-w-[820px]">
                  {LEARNINGS.map((l, i) => (
                    <li key={l.t} className="flex flex-col gap-3">
                      <span className={`${sectionLabel} !text-[#1271C4]`}>{i + 1}</span>
                      <p className="text-[20px] sm:text-[22px] font-semibold leading-[1.3] tracking-[-0.25px] text-[#181818]">{l.t}</p>
                      <p className={body}>{l.d}</p>
                    </li>
                  ))}
                </ol>
              }
            />
          </div>
        </div>

        <NextProject current="/work/official-website-renewal" />
      </main>
    </>
  );
}
