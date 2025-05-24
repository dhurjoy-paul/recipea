import { motion, useTransform, useScroll } from "framer-motion";
import { useRef } from "react";
import HeroSection from "./HeroSection";

const Carousel = () => {
  return (
    <div style={{ backgroundColor: "var(--color-background)" }}>
      {/* <div className="flex h-48 items-center justify-center">
        <span className="font-semibold uppercase text-neutral-500">
          Scroll down
        </span>
      </div> */}
      <HeroSection />
      <HorizontalScrollCarousel />
      {/* <div className="flex h-48 items-center justify-center">
        <span className="font-semibold uppercase text-neutral-500">
          Scroll up
        </span>
      </div> */}
    </div>
  );
};

const HorizontalScrollCarousel = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-95%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh]" style={{ backgroundColor: "var(--color-background)" }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-4">
          {cards.map((card) => {
            return <Card card={card} key={card.id} />;
          })}
        </motion.div>
      </div>
    </section>
  );
};

const Card = ({ card }) => {
  return (
    <div
      key={card.id}
      className="group relative h-[450px] w-[450px] overflow-hidden"
    >
      <div
        style={{
          backgroundImage: `url(${card.url})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "16px"
        }}
        className="absolute inset-0 z-0 transition-transform duration-300 group-hover:scale-110 "
      ></div>
    </div>
  );
};

export default Carousel;

const cards = [
  {
    url: "https://i.ibb.co/XZCw1CWF/img01.jpg",
    title: "Title 1",
    id: 1,
  },
  {
    url: "https://i.ibb.co/ycqGz9BT/img02.jpg",
    title: "Title 2",
    id: 2,
  },
  {
    url: "https://i.ibb.co/rKyy2GSS/img03.jpg",
    title: "Title 3",
    id: 3,
  },
  {
    url: "https://i.ibb.co/whHYynqT/img04.jpg",
    title: "Title 4",
    id: 4,
  },
  {
    url: "https://i.ibb.co/C3897NN7/img05.jpg",
    title: "Title 5",
    id: 5,
  },
  {
    url: "https://i.ibb.co/mrN6vMxr/img06.jpg",
    title: "Title 6",
    id: 6,
  },
  {
    url: "https://i.ibb.co/wNWPd1Ck/img07.jpg",
    title: "Title 7",
    id: 7,
  },
];
