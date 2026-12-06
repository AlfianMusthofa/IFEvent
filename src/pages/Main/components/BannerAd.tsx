import BannerCarousel from "./BannerCarousel";
import banner1 from "../../../assets/Gemini_Generated_Image_jecjh7jecjh7jecj.jpg";
import banner2 from "../../../assets/Gemini_Generated_Image_quxxbjquxxbjquxx.jpg";

const banners = [
  {
    id: 1,
    src: banner1,
    alt: "Digitalisasi acara",
    href: "/",
  },
  {
    id: 2,
    src: banner2,
    alt: "Digitalisasi acara",
    href: "/",
  },
];

const BannerAd = () => {
  return (
    <>
      <div className="max-w-[1200px] mx-auto mb-10">
        <BannerCarousel banners={banners} />
      </div>
    </>
  );
};

export default BannerAd;
