import { motion, useTransform, useScroll } from "framer-motion";
import { useRef, useLayoutEffect, useState } from "react";
import TiltedMarquee from "./TiltedMarquee";

const Carousel = () => {
  return (
    <div style={{ backgroundColor: "var(--color-background)" }}>
      <HorizontalScrollCarousel />
    </div>
  );
};

const HorizontalScrollCarousel = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const viewportRef = useRef(null);
  const carouselContentRef = useRef(null);

  const [viewportWidth, setViewportWidth] = useState(0);
  const [carouselTotalWidth, setCarouselTotalWidth] = useState(0);

  const cardWidth = 450;

  useLayoutEffect(() => {
    const calculateWidths = () => {
      if (viewportRef.current) {
        setViewportWidth(viewportRef.current.offsetWidth);
      }
      if (carouselContentRef.current) {
        setCarouselTotalWidth(carouselContentRef.current.offsetWidth);
      }
    };

    calculateWidths();
    window.addEventListener("resize", calculateWidths);
    return () => window.removeEventListener("resize", calculateWidths);
  }, [cards]);

  let startXstr = "0px";
  let endXstr = "0px";

  if (viewportWidth > 0 && carouselTotalWidth > 0) {
    let calculatedStartX;
    let calculatedEndX;

    if (carouselTotalWidth <= viewportWidth) {
      calculatedStartX = (viewportWidth - carouselTotalWidth) / 2;
      calculatedEndX = calculatedStartX;
    } else {
      calculatedStartX = viewportWidth / 2 - cardWidth / 2;
      calculatedEndX = viewportWidth / 2 + cardWidth / 2 - carouselTotalWidth;
    }

    startXstr = `${calculatedStartX}px`;
    endXstr = `${calculatedEndX}px`;
  }

  const x = useTransform(scrollYProgress, [0, 1], [startXstr, endXstr]);

  return (
    <section
      ref={targetRef}
      className="relative h-[300vh]"
      style={{ backgroundColor: "var(--color-background, white)" }}
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center">
        <div className="h-[5vh]" />
        <TiltedMarquee
          text='🍴 "Taste the World — One Recipe at a Time."'
          // bgColor="bg-indigo-500"
          bgColor="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500"
          angle={-3}
        />
        <div
          ref={viewportRef}
          className="flex-grow flex items-center overflow-hidden"
        >
          <motion.div
            ref={carouselContentRef}
            style={{ x }}
            className="flex gap-4"
          >
            {cards.map((card) => (
              <Card card={card} key={card.id} />
            ))}
          </motion.div>
        </div>
        <TiltedMarquee
          text='🧑‍🍳 "Cook. Create. Share. Repeat."'
          // bgColor="bg-indigo-500"
          bgColor="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
          angle={-3}
        />
        <div className="h-[5vh]" />
      </div>
    </section>
  );
};

const Card = ({ card }) => {
  return (
    <div
      key={card.id}
      className="group relative h-[450px] w-[450px] overflow-hidden shrink-0"
    >
      <div
        style={{
          backgroundImage: `url(${card.url})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "16px",
        }}
        className="absolute inset-0 z-0 transition-transform duration-300 group-hover:scale-110"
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
