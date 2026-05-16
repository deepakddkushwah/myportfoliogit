import React, { useEffect, useState, useRef } from "react";
import { motion, useMotionValue } from "framer-motion";
import { FaJava, FaReact } from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiFastapi,
  SiPython,
  SiDocker,
  SiMongodb,
  SiAngular,
} from "react-icons/si";
import { DiNodejsSmall } from "react-icons/di";

export default function Skills() {
  const skills = [
    
    { icon: <FaReact />, name: "React" },
  
    { icon: <SiTypescript />, name: "TypeScript" },
    { icon: <SiTailwindcss />, name: "Tailwind CSS" },
    { icon: <SiFastapi />, name: "FastAPI" },
    { icon: <SiDocker />, name: "Docker" },
    { icon: <DiNodejsSmall />, name: "Node.js" },
    { icon: <SiMongodb />, name: "MongoDB" },
    { icon: <SiAngular />, name: "Angular" },
  ];

  const repeated = [...skills, ...skills];
  const [dir, setDir] = useState(-1); 
  const [active, setActive] = useState(false);
  const sectionRef = useRef(null);
  const trackRef = useState(null)
  const touchY = useRef(null)
  const x= useMotionValue(0)


useEffect (()=>{
  const el = sectionRef.current;
  if(!el) return;

  const io = new IntersectionObserver((
    [entry]) => {
      setActive(entry.isIntersecting && entry.intersectionRatio > 0.1);
    },
  {threshold : [0.1]}
)
io.observe(el);
return () => io.disconnect();

}, [])

useEffect (()=>{
  if(!active) return;

  const onWheel = (e) => setDir(e.deltaY > 0 ? -1 : 1);
  const onTouchStart = (e) => (touchY.current = e.touches[0].clientY);
  const onTouchMove = (e)=>{
    if(touchY.current == null) return;
    const delta = e.touches[0].clientY - touchY.current;
    setDir (delta > 0 ? 1 : -1);
    touchY.current = e.touches[0].clientY
  };
  window.addEventListener('wheel', onWheel , {passive : true});
 window.addEventListener('touchstart', onTouchStart , {passive : true});
window.addEventListener('touchmove', onTouchMove , {passive : true});

return ()=>{
  window.removeEventListener('wheel', onWheel , {passive : true});
 window.removeEventListener('touchstart', onTouchStart , {passive : true});
window.removeEventListener('touchmove', onTouchMove , {passive : true});

}
},[active]);

useEffect(()=>{
  let id;
  let last = performance.now();
  const SPEED = 80;

  const tick = (now)=> {
    const dt = (now -last)/1000
    lastc= now;
    let next = x.get()+ SPEED*dir*dt;
    const loop = trackRef.current?.scrollWidth/2 || 0;

    if(loop){
      if(next <= -loop) next += loop;
      
    }
  }
})


  return (
    <section
      id="skills"
      ref={sectionRef}
      className="min-h-screen w-full pb-8 flex flex-col items-center justify-center relative bg-black text-white overflow-hidden"
    >
      {/* Glowing Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-[300px] h-[300px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-20 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-20 blur-[120px] animate-pulse delay-500"></div>
      </div>

      {/* Heading */}
      <motion.h2
        className="text-4xl mt-5 sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] z-10"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        My Skills
      </motion.h2>

      <motion.p
        className="mt-2 mb-8 text-white/90 text-base sm:text-lg z-10"
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        Modern Applications | Modern Technologies
      </motion.p>

      {/* Scrolling Skills */}
      <div
        className="relative w-full overflow-hidden cursor-pointer"
        onClick={() => setDir((prev) => -prev)} // click to reverse direction
      >
        <motion.div
        ref={trackRef}
          className="flex gap-10 text-6xl text-[#1cd8d2]"
          animate={{ x: dir === -1 ? ["0%", "-50%"] : ["-50%", "0%"] }}
          transition={{
            repeat: Infinity,
            duration: 20,
            ease: "linear",
          }}
        >
          {repeated.map((s, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-2 min-w-[120px]"
              aria-label={s.name}
              title={s.name}
            >
              <span className="hover:scale-125 transition-transform duration-300">
                {s.icon}
              </span>
              <p className="text-sm text-white">{s.name}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
