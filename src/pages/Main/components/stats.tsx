import CountUp from "./CountUp";

const Stats = () => {
  return (
    <>
      <div className="flex justify-center items-center bg-yellow-light gap-6 sm:gap-10 md:gap-[60px] px-4 py-6 sm:py-[35px]">
        <div className="flex flex-col items-center text-center">
          <h3 className="text-2xl sm:text-3xl font-semibold text-black">
            <CountUp end={50} suffix="+" />
          </h3>
          <p className="text-xs sm:text-base font-semibold text-black">
            Participants
          </p>
        </div>
        <div className="flex flex-col items-center text-center">
          <h3 className="text-2xl sm:text-3xl font-semibold text-black">
            <CountUp end={10} suffix="+" />
          </h3>
          <p className="text-xs sm:text-base font-semibold text-black">
            Mentors
          </p>
        </div>
        <div className="flex flex-col items-center text-center">
          <h3 className="text-2xl sm:text-3xl font-semibold text-black">
            <CountUp end={10} suffix="+" />
          </h3>
          <p className="text-xs sm:text-base font-semibold text-black">
            Events held
          </p>
        </div>
      </div>
    </>
  );
};

export default Stats;
