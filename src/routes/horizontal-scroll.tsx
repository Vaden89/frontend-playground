import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { createFileRoute } from "@tanstack/react-router";
import HorizontalScrollCss from "../styles/horizontal-scroll.css?url";
import { Navigation } from "../components/Navbar";

export const Route = createFileRoute("/horizontal-scroll")({
  component: RouteComponent,
  head: () => ({
    links: [
      {
        rel: "stylesheet",
        href: HorizontalScrollCss,
      },
    ],
  }),
});

function RouteComponent() {
  return (
    <div className="w-full flex flex-col wrapper">
      <Navigation />
      <div className="w-full h-dvh bg-pink-500" />
      <HorizontalScrollSection />
      <div className="w-full h-dvh bg-black" />
    </div>
  );
}

function HorizontalScrollSection() {
  const [viewportW, setViewportW] = useState(0);
  const [scrollRange, setScrollRange] = useState(0);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const ghostScrollRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useLayoutEffect(() => {
    const updateMeasurements = () => {
      if (scrollRef.current) {
        setScrollRange(scrollRef.current.scrollWidth);
        setViewportW(window.innerWidth);
      }
    };

    updateMeasurements();
    window.addEventListener("resize", updateMeasurements);
    return () => window.removeEventListener("resize", updateMeasurements);
  }, []);

  useEffect(() => {
    console.log(scrollYProgress.get());
  }, [scrollYProgress]);

  const physics = { damping: 15, mass: 0.27, stiffness: 55 };
  const transform = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -scrollRange + viewportW],
  );

  const spring = useSpring(transform, physics);

  return (
    <div ref={containerRef}>
      <div className="scroll-container">
        <motion.div
          ref={scrollRef}
          style={{ x: spring }}
          className="thumbnails-container"
        >
          <div className="thumbnails">
            <div className="thumbnail" />
            <div className="thumbnail" />
            <div className="thumbnail" />
            <div className="thumbnail" />
          </div>
        </motion.div>
      </div>
      <div
        ref={ghostScrollRef}
        style={{ height: scrollRange }}
        className="ghost"
      />
    </div>
  );
}
