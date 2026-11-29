"use client";
import Link from "next/link";
import FloatingNav from "../components/floating-nav";
import Footer from "../components/footer";
import { useLanguage } from "../context/language";
import { VISUAL_PROJECTS } from "../data/visual";

// Visual: branding, editorial and exhibition work from before KEWAZO.
// Each card opens the project page at /visual/[slug].
export default function Visual() {
  const { t } = useLanguage();

  return (
    <>
      <FloatingNav />
      <main className="px-4 sm:px-6 max-w-[1100px] mx-auto pb-28 w-full">
        <section className="grid grid-cols-1 min-[600px]:grid-cols-2 gap-2 pt-36 pb-14">
          <h1 className="text-[32px] font-bold leading-[28px] text-[#181818] tracking-[-0.5px] [text-box-trim:trim-both] [text-box-edge:cap_alphabetic]">
            {t.archives.heading}
          </h1>
          <p className="text-[20px] leading-[28px] text-[#576779] tracking-[-0.2px]">{t.archives.bio}</p>
        </section>

        <div className="border-t border-[var(--border)]" />

        <section className="pt-10 pb-10">
          <ul className="grid grid-cols-1 min-[700px]:grid-cols-2 gap-x-6 gap-y-14">
            {VISUAL_PROJECTS.map((p) => (
              <li key={p.slug}>
                <Link href={`/visual/${p.slug}`} className="group flex flex-col gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1271C4] rounded-xl">
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#f1f3f5]">
                    <img
                      src={p.thumb.src}
                      alt={p.title}
                      width={p.thumb.w}
                      height={p.thumb.h}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-baseline gap-4">
                      <h2 className="text-[18px] font-semibold leading-[1.35] tracking-[-0.25px] text-[#181818]">{p.title}</h2>
                      <p className="text-[14px] tracking-[-0.2px] text-[#576779] shrink-0">{p.year}</p>
                    </div>
                    <p className="text-[13px] tracking-[-0.2px] text-[#576779]">{p.tags.join(" · ")}</p>
                    <p className="text-[15px] leading-[1.5] tracking-[-0.2px] text-[#576779] line-clamp-3">{p.summary}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
