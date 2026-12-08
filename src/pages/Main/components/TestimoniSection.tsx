import { useReviews } from "../hooks/useReview";
import TestimoniCard from "./TestimoniCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";

const TestimoniSection = () => {
  const { data, error, isLoading } = useReviews(6);

  return (
    <>
      <div className="w-[1200px] mx-auto my-10">
        <p className="text-center mb-[30px] text-[17px] font-semibold tracking-wider">
          HONEST OPINION FROM OUR USERS
        </p>

        <div className="relative">
          <Swiper
            modules={[Navigation]}
            slidesPerView={3}
            spaceBetween={12}
            navigation={{
              prevEl: ".review-prev",
              nextEl: ".review-next",
            }}
          >
            {data?.map((rev) => (
              <SwiperSlide key={rev.id} className="!h-auto">
                <TestimoniCard
                  title={rev.event.title}
                  content={rev.content}
                  rating={rev.rating}
                  name={rev.user.name}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            className="review-prev absolute top-1/2 -left-1 z-10 -translate-y-1/2 rounded-full bg-white p-2 shadow-md transition disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Sebelumnya"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            className="review-next absolute top-1/2 -right-1 z-10 -translate-y-1/2 rounded-full bg-white p-2 shadow-md transition disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Berikutnya"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </>
  );
};

export default TestimoniSection;
