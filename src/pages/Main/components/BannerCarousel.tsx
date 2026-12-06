import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";

export type Banner = {
  id: number | string;
  src: string;
  alt: string;
  href?: string;
  /** Opsional: gambar khusus mobile (misalnya rasio 16:9) */
  mobileSrc?: string;
};

type BannerCarouselProps = {
  banners: Banner[];
  autoplayDelay?: number;
  className?: string;
};

const defaultBanners: Banner[] = [
  {
    id: 1,
    src: "/banners/digitalisasi-acara.jpg",
    alt: "Ingin digitalisasi acara Anda? Hubungi kami sekarang",
    href: "/kontak",
  },
  {
    id: 2,
    src: "/banners/banner-2.jpg",
    alt: "Banner promo kedua",
    href: "/promo",
  },
];

export default function BannerCarousel({
  banners = defaultBanners,
  autoplayDelay = 4000,
  className = "",
}: Partial<BannerCarouselProps>) {
  const swiperRef = useRef<SwiperType | null>(null);
  const isMulti = banners.length > 1;

  return (
    <div className={`banner-carousel group relative ${className}`}>
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        rewind={isMulti}
        allowTouchMove={isMulti}
        speed={600}
        autoplay={
          isMulti
            ? {
                delay: autoplayDelay,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
            : false
        }
        pagination={isMulti ? { clickable: true } : false}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        className="overflow-hidden rounded-xl"
      >
        {banners.map((b, i) => {
          const image = (
            <picture>
              {b.mobileSrc && (
                <source media="(max-width: 640px)" srcSet={b.mobileSrc} />
              )}
              <img
                src={b.src}
                alt={b.alt}
                className="block h-auto w-full"
                loading={i === 0 ? "eager" : "lazy"}
                draggable={false}
              />
            </picture>
          );

          return (
            <SwiperSlide key={b.id}>
              {b.href ? <a href={b.href}>{image}</a> : image}
            </SwiperSlide>
          );
        })}
      </Swiper>

      {isMulti && (
        <>
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Banner sebelumnya"
            className="absolute left-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-blue-900 shadow-md transition-opacity hover:bg-white focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:flex md:opacity-0 md:group-hover:opacity-100"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Banner berikutnya"
            className="absolute right-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-blue-900 shadow-md transition-opacity hover:bg-white focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:flex md:opacity-0 md:group-hover:opacity-100"
          >
            <ChevronRight size={22} />
          </button>
        </>
      )}
    </div>
  );
}
