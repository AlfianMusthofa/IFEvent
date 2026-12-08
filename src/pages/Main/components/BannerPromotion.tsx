import banner from "../../../assets/Gemini_Generated_Image_u9qzkeu9qzkeu9qz.jpg";
import banner2 from "../../../assets/Gemini_Generated_Image_rsgrpkrsgrpkrsgr.jpg";
import banner3 from "../../../assets/Gemini_Generated_Image_i57jhei57jhei57j.jpg";
import BannerCarousel from "./BannerCarousel";

const banners = [
  {
    id: 1,
    src: banner,
    alt: "Digitalisasi acara",
    href: "/",
  },
  {
    id: 2,
    src: banner2,
    alt: "Digitalisasi acara",
    href: "/",
  },
  {
    id: 3,
    src: banner3,
    alt: "Digitalisasi acara",
    href: "/",
  },
];

const BannerPromotion = () => {
  return (
    <>
      <div className="max-w-[1200px] mx-auto mb-10">
        <BannerCarousel banners={banners} />
      </div>
    </>
  );
};

export default BannerPromotion;
