import Marquee from "react-fast-marquee";

const TiltedMarquee = ({ text, bgColor = "bg-indigo-500", textColor = "text-white", angle = "-6" }) => {
  return (
    <div className={`relative w-full h-16 overflow-hidden`}>
      <div
        className={`absolute w-[150%] -left-[25%] h-full transform rotate-[${angle}deg] z-10`}
      >
        <Marquee
          speed={60}
          gradient={false}
          className={`w-full h-full ${bgColor} ${textColor} flex items-center font-bold text-lg px-4`}
        >
          {Array(10)
            .fill(`${text}`)
            .map((item, i) => (
              <span key={i} className="mx-4 whitespace-nowrap">
                {item}
              </span>
            ))}
        </Marquee>
      </div>
    </div>
  );
};

export default TiltedMarquee;
