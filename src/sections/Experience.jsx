import { motion, useScroll, useTransform } from "framer-motion";
import { useMemo, useState, useRef, useEffect } from "react";

const w1 = null;
const m2 = null;
const w2 = null;


// Your Experience Data
const experience = [
  {
    name: "Healthcare Management System",
    role: "Frontend Developer",
    review:
     ` Developed scalable React.js components for patient and appointment management
       Integrated REST APIs for real-time data updatesImproved performance using lazy 
       loading and optimized renderingBuilt responsive UI with Tailwind CSS,`,
    image: w1,
  },
  {
    name: " Travel Industry Platform",
    role: "React Developer",
    review:
     ` Developed responsive and dynamic UI for trip listings and booking system using React.js
       Implemented search, filtering, and trip detail pages for better user experience
        Integrated RESTful APIs for trip data, pricing, and booking management
       Managed application state using Context API / Redux Toolkit
       Optimized performance and ensured mobile responsiveness`,
    image: m2,
  },
  {
    name: "Web Application Development",
    role: "Frontend Engineer",
    review:
      `Translated UI/UX designs into functional React components Ensured cross-browser compatibility and mobile responsiveness
      Improved application performance and code maintainability Collaborated with backend team for secure API integration`,
    image: w2,
  },
];

// Experience Single Item
function ExperienceItem({ exp, idx, start, end, scrollYProgress, layout }) {
  const scale = useTransform(scrollYProgress, [start, end], [0, 1]);
  const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);
  const y = useTransform(scrollYProgress, [start, end], [idx % 2 === 0 ? 30 : -30, 0]);
  const x = useTransform(scrollYProgress, [start, end], [-24, 0]);

  // DESKTOP Layout
  if (layout === "desktop") {
    return (
      <div className="relative flex flex-1 justify-center items-center min-w-0">
        {/* Dot */}
        <motion.div
          className="z-10 w-7 h-7 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.1)]"
          style={{ scale, opacity }}
        />

        {/* Line Up/Down */}
        <motion.div
          className={`absolute ${idx % 2 === 0 ? "-top-8" : "bottom-8"} w-[3px] bg-white/40`}
          style={{ height: 40, opacity }}
        />

        {/* Card */}
        <motion.article
          className={`absolute ${
            idx % 2 === 0 ? "bottom-12" : "top-12"
          } bg-gray-900/80 backdrop-blur border border-gray-700/70 rounded-xl p-7 w-[320px] shadow-lg`}
          style={{ opacity, y, maxWidth: "90vw" }}
          transition={{ duration: 0.4, delay: idx * 0.15 }}
        >
          <h3 className="text-xl font-semibold">{exp.name}</h3>
          <p className="text-md text-gray-400 mb-3">{exp.role}</p>
          <p className="text-sm text-gray-300">{exp.review}</p>
        </motion.article>
      </div>
    );
  }

  // MOBILE Layout
  return (
    <div className="relative flex items-start">
      <motion.div
        className="absolute -left-[14px] top-3 z-10 w-7 h-7 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.1)]"
        style={{ scale, opacity }}
      />

      <motion.article
        className="bg-gray-900/80 backdrop-blur border border-gray-700/70 rounded-xl p-5 w-[90vw] max-w-sm ml-6 shadow-lg"
        style={{ opacity, x }}
        transition={{ duration: 0.4, delay: idx * 0.15 }}
      >
        <h3 className="text-lg font-semibold">{exp.name}</h3>
        <p className="text-sm text-gray-400 mb-2">{exp.role}</p>
        <p className="text-sm text-gray-300">{exp.review}</p>
      </motion.article>
    </div>
  );
}

// MAIN Component
export default function Experience() {
  const sceneRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
  }, []);

  const SCENE_HEIGHT_VH = isMobile ? 160 * experience.length : 120 * experience.length;

  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end end"],
  });

  const thresholds = useMemo(
    () => experience.map((_, i) => (i + 1) / experience.length),
    []
  );

  const lineSize = useTransform(scrollYProgress, (v) => `${v * 100}%`);

  return (
    <section id="experience" className="relative bg-black text-white">
      <div
        ref={sceneRef}
        style={{ height: `${SCENE_HEIGHT_VH}vh`, minHeight: "120vh" }}
        className="relative"
      >
        <div className="sticky top-0 h-screen flex flex-col">
          <h2 className="text-4xl sm:text-5xl font-semibold mt-5 text-center">Experience</h2>

          <div className="flex flex-1 items-center justify-center px-6 pb-10">
            {/* DESKTOP */}
            {!isMobile && (
              <div className="relative w-full max-w-7xl">
                {/* Horizontal Line */}
                <div className="relative h-[6px] bg-white/15 rounded">
                  <motion.div
                    className="absolute left-0 top-0 h-[6px] bg-white rounded origin-left"
                    style={{ width: lineSize }}
                  />
                </div>

                {/* Items */}
                <div className="relative flex justify-between mt-0">
                  {experience.map((exp, idx) => (
                    <ExperienceItem
                      key={idx}
                      exp={exp}
                      idx={idx}
                      start={idx === 0 ? 0 : thresholds[idx - 1]}
                      end={thresholds[idx]}
                      scrollYProgress={scrollYProgress}
                      layout="desktop"
                    />
                  ))}
                </div>
              </div>
            )}

            {/* MOBILE */}
            {isMobile && (
              <div className="relative w-full max-w-md">
                {/* Vertical Line */}
                <div className="absolute left-0 top-0 bottom-0 w-[6px] bg-white/15 rounded">
                  <motion.div
                    className="absolute top-0 left-0 w-[6px] bg-white rounded origin-top"
                    style={{ height: lineSize }}
                  />
                </div>

                <div className="relative flex flex-col gap-10 ml-6 pb-28">
                  {experience.map((exp, idx) => (
                    <ExperienceItem
                      key={idx}
                      exp={exp}
                      idx={idx}
                      start={idx === 0 ? 0 : thresholds[idx - 1]}
                      end={thresholds[idx]}
                      scrollYProgress={scrollYProgress}
                      layout="mobile"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
