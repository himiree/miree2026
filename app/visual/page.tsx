"use client";
import Link from "next/link";
import FloatingNav from "../components/floating-nav";
import Footer from "../components/footer";
import { useLanguage } from "../context/language";
import { VISUAL_ALBUM, VISUAL_PROJECTS } from "../data/visual";

// Visual: 12 columns. Left 3: the album, one image after another.
// Right 9: one project per row, wide image with year/disciplines and title under it.
export default function Visual() {
  const { t } = useLanguage();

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
            {/* Album */}
            <aside className="order-2 md:order-1 md:col-span-3 flex flex-col gap-4" aria-label="Album">
              {VISUAL_ALBUM.map((a, n) => (
                <img
                  key={a.src}
                  src={a.src}
                  alt={`Album ${n + 1}`}
                  width={a.w}
                  height={a.h}
                  loading="lazy"
                  className={`block w-full h-auto ${a.round ? "rounded-full w-1/2 mx-auto" : "rounded-[12px]"}`}
                />
              ))}
            </aside>

            {/* Projects */}
            <ul className="order-1 md:order-2 md:col-span-9 flex flex-col gap-16">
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
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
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
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
