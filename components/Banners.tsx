"use client";

import { Suspense } from "react";
import { cn } from "@/lib/cn";
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { ChevronRight } from "./Icons";

const ART = "absolute inset-0 -z-10 size-full transition-transform duration-500 ease-in-out group-hover:scale-104";
/* Narrow banners (two-up on tablets): keep the art at full height and slide it
   partly off the right edge so it never sits under the copy. */
const NARROW = "@max-[440px]:inset-auto @max-[440px]:top-0 @max-[440px]:-right-[30%] @max-[440px]:h-full @max-[440px]:w-auto @max-[440px]:max-w-none";

/** Banner artwork (copy is live text on top). Anchored right so the art clears the copy. */
function BannerArt({ src, priority }: { src: string; priority?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      aria-hidden
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      className={cn(ART, "object-cover object-right", NARROW)}
    />
  );
}

function Lightning() {
  const fighters = [
    { cx: 104, top: 66, w: 62 },
    { cx: 236, top: 50, w: 74 },
    { cx: 368, top: 66, w: 62 },
  ];
  return (
    <svg className={ART} viewBox="0 0 473 197" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="fighter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b3f86" />
          <stop offset="1" stopColor="#081a40" />
        </linearGradient>
        <radialGradient id="glow" cx=".5" cy=".4" r=".6">
          <stop offset="0" stopColor="#8fe0ff" stopOpacity=".55" />
          <stop offset="1" stopColor="#8fe0ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="473" height="197" fill="url(#glow)" />
      {[
        "M36 0 56 46 42 52 70 118 50 124 64 160",
        "M440 0 418 38 432 44 404 106 420 110 402 150",
        "M170 0 160 24 168 28 150 66",
        "M300 0 312 30 304 34 322 70",
      ].map((d, i) => (
        <path key={i} d={d} stroke="#d9f4ff" strokeWidth="2.2" fill="none" className="animate-bolt opacity-0" style={{ animationDelay: `${i * 0.6}s` }} />
      ))}
      {fighters.map(({ cx, top, w }) => (
        <g key={cx}>
          <path
            d={`M${cx - w} 197 C${cx - w} ${top + 70} ${cx - w * 0.55} ${top + 48} ${cx} ${top + 46} C${cx + w * 0.55} ${top + 48} ${cx + w} ${top + 70} ${cx + w} 197Z`}
            fill="url(#fighter)"
            stroke="#7fd4ff"
            strokeOpacity=".55"
            strokeWidth="1.5"
          />
          <ellipse cx={cx} cy={top + 18} rx={w * 0.36} ry={w * 0.44} fill="url(#fighter)" stroke="#7fd4ff" strokeOpacity=".55" strokeWidth="1.5" />
        </g>
      ))}
    </svg>
  );
}

const banners = [
  {
    eyebrow: "New Original",
    title: ["Expand", "Your Cluster"],
    bg: "bg-banner-cluster",
    art: <BannerArt src="/banners/cluster.webp" priority />,
    cta: "Play Now",
  },
  {
    eyebrow: "Engine is Now Live!",
    title: ["Valkyrie, Donut,", "Paperclip & more"],
    bg: "bg-banner-studio",
    art: <BannerArt src="/banners/engine.webp" />,
    cta: "Play Now",
    tag: "engine",
  },
  {
    title: ["FIGHT NIGHT"],
    subtitle: "Live main card – this weekend",
    bg: "bg-banner-fight",
    art: <Lightning />,
  },
];

type Banner = (typeof banners)[number];

function BannerCard({ b }: { b: Banner }) {
  return (
    <a
      href="#"
      className={cn(
        "@container group relative isolate block h-[197px] overflow-hidden rounded-lg transition duration-300 ease-in-out hover:-translate-y-[3px] hover:shadow-[0_10px_24px_rgb(0_0_0/0.35)]",
        b.bg,
      )}
    >
      {b.art}
      <div className="relative flex h-full flex-col px-[26px] pt-[22px] pb-5">
        {b.eyebrow && <div className="mb-1.5 text-[16px] font-semibold text-[rgb(225_234_250/0.82)]">{b.eyebrow}</div>}
        <div
          className={cn(
            "flex flex-col text-shadow-[0_2px_8px_rgb(0_0_0/0.2)]",
            b.cta
              ? "text-[24px] leading-[30px] font-bold"
              : "mt-auto items-center text-[30px] leading-none font-black tracking-[1px] italic",
          )}
        >
          {b.title.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        {b.subtitle && <div className="mt-1 text-center text-[13px] font-semibold text-white/85">{b.subtitle}</div>}
        {b.cta && (
          <div className="mt-auto flex items-center gap-3.5">
            <span className="inline-grid h-[43px] place-items-center rounded-lg bg-white/30 px-[26px] text-[16px] font-medium shadow-[inset_0_1px_0_rgb(255_255_255/0.2)] backdrop-blur-sm transition-colors duration-200 group-hover:bg-white/42">
              {b.cta}
            </span>
            {b.tag && <span className="text-[22px] font-bold tracking-[-0.5px]">{b.tag}</span>}
          </div>
        )}
      </div>
    </a>
  );
}

/** Round frosted "next" button over the right edge of the banner (phones only). */
function NextButton({ slot }: { slot: string }) {
  const swiper = useSwiper();
  return (
    <button
      slot={slot}
      type="button"
      aria-label="Next banner"
      onClick={() => swiper.slideNext()}
      className="absolute top-[calc(50%+3px)] right-[27px] z-10 grid size-[38px] -translate-y-1/2 place-items-center rounded-full border border-white/18 bg-[rgb(22_27_54/0.62)] text-white shadow-[0_4px_12px_rgb(0_0_0/0.3)] backdrop-blur-sm transition-colors duration-200 hover:bg-[rgb(40_47_86/0.75)] active:scale-95 tab:hidden"
    >
      <ChevronRight size={14} />
    </button>
  );
}

export default function Banners() {
  return (
    <section className="border-b border-line-2 bg-top pt-[25px] pb-[26px] max-tab:pb-6">
      <div className="page-container">
        {/* On phones the carousel runs to the screen edge so the next banner peeks in. */}
        <div className="@container max-tab:-mr-5">
          {/* Swiper reads the clock while rendering, so it renders at request time;
              the static fallback matches the carousel at every width, so nothing shifts. */}
          <Suspense
            fallback={
              <div className="grid grid-cols-[repeat(3,calc(100%-40px))] gap-5 overflow-hidden @min-[640px]:grid-cols-[repeat(3,calc((100%-20px)/2))] @min-[1100px]:grid-cols-3">
                {banners.map((b, i) => (
                  <BannerCard key={i} b={b} />
                ))}
              </div>
            }
          >
            <Swiper
              className="banner-swiper"
              modules={[Autoplay, Pagination]}
              spaceBetween={20}
              speed={600}
              slidesPerView="auto"
              breakpointsBase="container"
              breakpoints={{ 640: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } }}
              autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
              pagination={{ clickable: true }}
              rewind
              watchOverflow
              grabCursor
            >
              {banners.map((b, i) => (
                <SwiperSlide key={i}>
                  <BannerCard b={b} />
                </SwiperSlide>
              ))}
              <NextButton slot="container-end" />
            </Swiper>
          </Suspense>
        </div>
      </div>
    </section>
  );
}
