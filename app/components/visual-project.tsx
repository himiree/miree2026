"use client";
import Link from "next/link";
import FloatingNav from "./floating-nav";
import Footer from "./footer";
import { VISUAL_PROJECTS, type VisualProject } from "../data/visual";

// Project page for a Visual item, laid out like the case studies:
// title, profile row, text, then every screen stacked full width.

const label = "text-[12.8px] leading-[19.2px] tracking-[-0.25px] text-[#576779]";
const body = "text-[17px] sm:text-[20px] leading-[1.5] tracking-[-0.25px] text-[#181818]";

function Media({ m, alt }: { m: VisualProject["media"][number]; alt: string }) {
  return (
    <figure className="flex flex-col gap-3 m-0">
      <div className="rounded-[16px] overflow-hidden border border-[#e6e9ed] bg-[#f5f7fb]">
        {m.video ? (
          <video
            src={m.src}
            poster={m.src.replace(/\.mp4$/, "-poster.jpg")}
            controls
            playsInline
            preload="metadata"
            className="block w-full h-auto"
          />
        ) : (
          <img src={m.src} alt={alt} width={m.w} height={m.h} loading="lazy" className="block w-full h-auto" />
        )}
      </div>
      {m.caption && <figcaption className="text-[14px] leading-[1.5] tracking-[-0.2px] text-[#576779]">{m.caption}</figcaption>}
    </figure>
  );
}

export default function VisualProjectPage({ project: p }: { project: VisualProject }) {
  const i = VISUAL_PROJECTS.findIndex((x) => x.slug === p.slug);
  const next = VISUAL_PROJECTS[(i + 1) % VISUAL_PROJECTS.length];

  const profile = [
    { k: "Project", v: p.project },
    { k: "Duration", v: p.duration },
    { k: "Discipline", v: p.tags.join(", ") },
    ...(p.award ? [{ k: "Recognition", v: p.award }] : []),
  ];

  return (
    <>
      <FloatingNav />
      <main className="bg-white text-[#181818] min-h-screen">
        <div className="flex flex-col gap-16 px-5 sm:px-[40px] pt-32 pb-24 max-w-[1280px] mx-auto w-full">
          {/* Title + profile */}
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-6">
              <Link href="/visual" className="text-[14px] font-medium tracking-[-0.2px] text-[#576779] hover:text-[#181818] transition-colors w-fit">
                ← Visual
              </Link>
              <h1 className="text-[38px] sm:text-[52px] font-bold leading-[1.1] tracking-[-1px] text-[#181818] max-w-[900px] text-balance">
                {p.title}
              </h1>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-12 gap-x-6 md:gap-x-8 gap-y-8 text-[14px] leading-[1.5] tracking-[-0.25px] text-[#181818]">
              {profile.map((row) => (
                <div key={row.k} className="md:col-span-3 flex flex-col gap-3">
                  <p className={label}>{row.k}</p>
                  <p>{row.v}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Text */}
          <div className="grid grid-cols-1 md:grid-cols-12 md:gap-8">
            <div className={`md:col-span-8 flex flex-col gap-4 ${body}`}>
              {p.body.map((para) => (
                <p key={para.slice(0, 40)}>{para}</p>
              ))}
            </div>
          </div>

          {/* Media */}
          <div className="flex flex-col gap-6 sm:gap-8">
            {p.media.map((m, n) => (
              <Media key={m.src} m={m} alt={`${p.title}, image ${n + 1}`} />
            ))}
          </div>

          {p.outro && <p className={`${body} text-center`}>{p.outro}</p>}

          {/* Next project */}
          <div className="border-t border-[var(--border)] pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <Link href="/visual" className="text-[16px] font-medium tracking-[-0.25px] text-[#576779] hover:text-[#181818] transition-colors">
              ← All visual work
            </Link>
            <Link href={`/visual/${next.slug}`} className="group flex items-center gap-4">
              <span className="flex flex-col items-end">
                <span className={label}>Next project</span>
                <span className="text-[18px] font-semibold tracking-[-0.25px] text-[#181818] group-hover:opacity-70 transition-opacity">{next.title} →</span>
              </span>
              <span className="relative w-[96px] aspect-[4/3] rounded-[8px] overflow-hidden bg-[#f1f3f5] shrink-0">
                <img src={next.thumb.src} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
              </span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
