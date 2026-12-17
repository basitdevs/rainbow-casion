"use client";

import {
  Children,
  Suspense,
  useCallback,
  useState,
  type ReactNode,
} from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Mousewheel } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/free-mode";
import { ChevronLeft, ChevronRight } from "./Icons";

type Props = {
  icon: ReactNode;
  title: string;
  children: ReactNode;
};

/** Cards per view by the carousel's own width (sidebar-aware). Phones render
    on a 512px canvas (472px carousel), which shows four cards like the reference. */
const breakpoints = {
  0: { slidesPerView: 4, slidesPerGroup: 4 },
  760: { slidesPerView: 5, slidesPerGroup: 5 },
  950: { slidesPerView: 6, slidesPerGroup: 6 },
  1150: { slidesPerView: 7, slidesPerGroup: 7 },
  1350: { slidesPerView: 8, slidesPerGroup: 8 },
};

/* Paired arrows: each half has its own 1px border – bright when active, dim when
   disabled – and the active half sits on top so the shared divider is bright. */
const arrowBtn =
  "relative grid h-10 w-[61px] place-items-center border border-[#3a3f65] bg-arrow text-white transition-colors duration-200 first:rounded-l-lg last:-ml-px last:rounded-r-lg enabled:z-1 hover:enabled:bg-arrow-hover disabled:cursor-default disabled:border-[#232745] disabled:bg-[#1b203d] disabled:text-[#5c6185] max-tab:w-10";

export default function GameRow({
  icon,
  title,
  children,
}: Props) {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const slides = Children.toArray(children);

  const sync = useCallback((s: SwiperType) => {
    setEdges({ start: s.isBeginning, end: s.isEnd });
  }, []);

  return (
    <section className="mb-[60px]">
      <div className="mb-[21px] flex h-10 items-center justify-between gap-3">
        <h2 className="flex min-w-0 items-center text-[22.5px] font-medium whitespace-nowrap">
          <span className="mr-3 grid w-7 flex-none place-items-center text-accent [&>svg]:size-[26px]">{icon}</span>
          <span className="truncate">{title}</span>
          <a
            href="#"
            className="ml-[13px] flex-none translate-y-[1.5px] text-[18px] font-medium text-ink-3 transition-colors duration-200 hover:text-white max-tab:hidden"
          >
            View All
          </a>
        </h2>
        <div className="flex flex-none">
          <button
            type="button"
            className={arrowBtn}
            disabled={edges.start}
            onClick={() => swiper?.slidePrev()}
            aria-label="Previous"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            type="button"
            className={arrowBtn}
            disabled={edges.end}
            onClick={() => swiper?.slideNext()}
            aria-label="Next"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Swiper reads the clock while rendering, so it renders at request time;
          the fallback is a static copy of the first cards, so nothing shifts. */}
      <Suspense
        fallback={
          <div className="@container">
            <div className="grid auto-cols-[calc((100%-36px)/4)] grid-flow-col gap-3 overflow-hidden @min-[760px]:auto-cols-[calc((100%-48px)/5)] @min-[950px]:auto-cols-[calc((100%-60px)/6)] @min-[1150px]:auto-cols-[calc((100%-72px)/7)] @min-[1350px]:auto-cols-[calc((100%-84px)/8)]">
              {slides.slice(0, 8)}
            </div>
          </div>
        }
      >
        <Swiper
          className="game-swiper"
          modules={[FreeMode, Mousewheel]}
          spaceBetween={12}
          speed={550}
          breakpointsBase="container"
          breakpoints={breakpoints}
          slidesPerView={8}
          slidesPerGroup={8}
          freeMode={{ enabled: true, sticky: true, momentumRatio: 0.6 }}
          mousewheel={{ forceToAxis: true }}
          watchOverflow
          grabCursor
          onSwiper={(s) => {
            setSwiper(s);
            sync(s);
          }}
          onProgress={sync}
          onResize={sync}
          onBreakpoint={sync}
        >
          {slides.map((child, i) => (
            <SwiperSlide key={i}>{child}</SwiperSlide>
          ))}
        </Swiper>
      </Suspense>
    </section>
  );
}
