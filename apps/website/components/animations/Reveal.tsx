"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface RevealProps {
  children: React.ReactNode;
  width?: "fit-content" | "100%";
  y?: number;
  duration?: number;
  delay?: number;
}

export const Reveal = ({ children, width = "fit-content", y = 75, duration = 0.5, delay = 0.25 }: RevealProps) => {
  const mainControls = useRef(null);

  useGSAP(() => {
    gsap.from(mainControls.current, {
      opacity: 0,
      y: y,
      duration: duration,
      delay: delay,
      ease: "power2.out",
      scrollTrigger: {
        trigger: mainControls.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });
  }, [mainControls]);

  return (
    <div ref={mainControls} style={{ position: "relative", width, overflow: "hidden" }}>
      {children}
    </div>
  );
};
