"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import FloatingNav from "../components/floating-nav";
import Footer from "../components/footer";
import { useLanguage } from "../context/language";
import { VISUAL_ALBUM_COLUMNS, VISUAL_PROJECTS } from "../data/visual";

// Visual: 12 columns. Left 3 are left empty.
// Right 9: one project per row (wide image, year/disciplines, title), then the album.
// ODD82 branding: the logo sits at the end of the album and opens these slides
const ODD82_SLIDES = [
  "/images/ODD82_logo.gif",
  "/images/odd82/page_1.png",
  "/images/odd82/page_2.png",
  "/images/odd82/page_4.png",
  "/images/odd82/page_6.png",
  "/images/odd82/page_7.png",
  "/images/odd82/page_8.png",
];

const zoom =
  "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.12] motion-reduce:transition-none motion-reduce:group-hover:scale-100";

function Carousel({ slides, title, onClose }: { slides: string[]; title: string; onClose: () => void }) {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((n) => (n + d + slides.length) % slides.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const arrow = "absolute z-20 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors";
  return (
    <div role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-[100] flex items-center justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" />
      <button onClick={(e) => { e.stopPropagation(); go(-1); }} className={`${arrow} left-4`} aria-label="Previous">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M11 14L6 9l5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <div className="relative z-10 flex flex-col items-center gap-4 max-w-[90vw] max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
        <img key={i} src={slides[i]} alt={`${title} ${i + 1} of ${slides.length}`} className="max-h-[80vh] max-w-[90vw] object-contain rounded-xl" />
        <div className="flex gap-2">
          {slides.map((_, n) => (
            <button key={n} onClick={() => setI(n)} aria-label={`Slide ${n + 1}`} className={`w-[6px] h-[6px] rounded-full transition-colors ${n === i ? "bg-white" : "bg-white/30"}`} />
          ))}
        </div>
      </div>
      <button onClick={(e) => { e.stopPropagation(); go(1); }} className={`${arrow} right-4`} aria-label="Next">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M7 4l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <button onClick={onClose} className="absolute top-4 right-4 z-20 w-8 h-8 flex items-center justify-center rounded-full bg-white/90 text-[#181818] hover:bg-white transition-colors" aria-label="Close">
        <svg width="14" height="14" viewBox="0 0 12 12" fill="none"><path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
      </button>
    </div>
  );
}

export default function Visual() {
  const { t } = useLanguage();
  const [odd82Open, setOdd82Open] = useState(false);

  return (
    <>
      <FloatingNav />
      <main className="bg-white text-[#181818] min-h-screen">
        <div className="flex flex-col px-5 sm:px-[40px] pb-28 w-full">
          <section className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 pt-36 pb-14">
            <h1 className="md:col-span-3 text-[32px] font-bold leading-[28px] text-[#181818] tracking-[-0.5px] [text-box-trim:trim-both] [text-box-edge:cap_alphabetic]">
              {t.archives.heading}
            </h1>
            <p className="md:col-span-9 text-[20px] leading-[28px] text-[#576779] tracking-[-0.2px]">{t.archives.bio}</p>
          </section>

          <div className="border-t border-[var(--border)]" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-16 pt-10">
            {/* Left 3 columns stay empty; projects, then the album, in the right 9 */}
            <div className="md:col-start-4 md:col-span-9">
            <ul className="flex flex-col gap-16">
              {VISUAL_PROJECTS.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/visual/${p.slug}`}
                    className="group flex flex-col gap-6 rounded-[16px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1271C4]"
                  >
                    <div className="relative aspect-[7/2] rounded-[16px] overflow-hidden bg-[#f1f3f5]">
                      <img
                        src={p.thumb.src}
                        alt={p.title}
                        width={p.thumb.w}
                        height={p.thumb.h}
                        loading="lazy"
                        className={`absolute inset-0 w-full h-full object-cover ${zoom}`}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-9 gap-2 sm:gap-8">
                      <p className="sm:col-span-3 text-[15px] leading-[1.5] tracking-[-0.2px] text-[#181818] sm:pt-[0.4em]">
                        {p.year} | {p.tags.join(" | ")}
                      </p>
                      <h2 className="sm:col-span-6 text-[28px] sm:text-[36px] font-normal leading-[1.2] tracking-[-0.8px] text-[#181818] text-balance">
                        {p.title}
                      </h2>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
              {/* Album, under the projects: three fixed columns, each read top to bottom */}
              <section aria-label="Album" className="mt-24 grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
                {VISUAL_ALBUM_COLUMNS.map((col, c) => (
                  <div key={c} className="flex flex-col gap-4">
                    {col.map((a, n) =>
                      "odd82" in a ? (
                    <button
                      key="odd82"
                      type="button"
                      onClick={() => setOdd82Open(true)}
                      aria-label="ODD82 branding: open the slides"
                      className="group relative block w-full overflow-hidden rounded-[12px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1271C4]"
                    >
                      <img src="/images/ODD82_logo.gif" alt="ODD82 logo" width={800} height={450} loading="lazy" className={`block w-full h-auto ${zoom}`} />
                      <span
                        aria-hidden
                        className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300"
                      >
                        <span className="rounded-full bg-white px-4 py-2 text-[14px] font-semibold tracking-[-0.2px] text-[#181818]">More</span>
                      </span>
                    </button>
                      ) : a.href ? (
                        <a
                          key={a.src}
                          href={a.href}
                          target="_blank"
                          rel="noopener"
                          className="group relative block overflow-hidden rounded-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1271C4]"
                        >
                          <img src={a.src} alt={a.label ?? ""} width={a.w} height={a.h} loading="lazy" className={`block w-full h-auto ${zoom}`} />
                          {a.label && (
                            <span className="absolute inset-0 flex items-center justify-center p-6 bg-black/45 backdrop-blur-[6px] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
                              <span className="text-center text-[17px] sm:text-[18px] font-semibold leading-[1.35] tracking-[-0.3px] text-white text-balance">
                                {a.label} <span aria-hidden>↗</span>
                              </span>
                            </span>
                          )}
                        </a>
                      ) : (
                        <div key={a.src} className={`group overflow-hidden ${a.round ? "rounded-full w-1/2 mx-auto" : "rounded-[12px]"}`}>
                          <img src={a.src} alt={`Album ${c + 1}.${n + 1}`} width={a.w} height={a.h} loading="lazy" className={`block w-full h-auto ${zoom}`} />
                        </div>
                      ),
                    )}
                  </div>
                ))}
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      {odd82Open && <Carousel slides={ODD82_SLIDES} title="ODD82 branding" onClose={() => setOdd82Open(false)} />}
    </>
  );
}
