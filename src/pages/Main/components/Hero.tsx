import { Typewriter } from "react-simple-typewriter";

const Hero = () => {
  return (
    <>
      <div className="hero">
        <div className="max-w-[1200px] mx-auto heroContent px-4 py-6 sm:px-6 md:px-[15px] gap-3 md:gap-[13px] text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-[46px] leading-tight font-semibold text-white tracking-[1px]">
            <Typewriter words={["Welcome to ElevateHub!"]} cursor />
          </h1>
          <div className="inline-block py-[3px] px-[10px] bg-yellow-primer mt-5">
            <p className="text-sm sm:text-base font-semibold text-black tracking-[1px] sm:tracking-[2px]">
              Knowledge and Skills Increase, Career and Business Soar
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
