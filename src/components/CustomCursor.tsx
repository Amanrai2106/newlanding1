"use client";
import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CustomCursor = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  // Mouse position values
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Spring configuration for the outer ring (slower, smooth follow)
  const springConfigRing = { damping: 30, stiffness: 200, mass: 0.8 };
  const cursorXSpringRing = useSpring(cursorX, springConfigRing);
  const cursorYSpringRing = useSpring(cursorY, springConfigRing);

  // Spring configuration for the inner dot (faster, almost instant)
  const springConfigDot = { damping: 50, stiffness: 1000, mass: 0.2 };
  const cursorXSpringDot = useSpring(cursorX, springConfigDot);
  const cursorYSpringDot = useSpring(cursorY, springConfigDot);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      
      // Only show cursor after first movement to avoid initial flash
      if (!isVisible) setIsVisible(true);
    };

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("contextmenu", handleContextMenu);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("contextmenu", handleContextMenu);
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99999] mix-blend-difference border border-white rounded-full flex items-center justify-center"
        style={{
          x: cursorXSpringRing,
          y: cursorYSpringRing,
          translateX: "-50%",
          translateY: "-50%",
          width: 32,
          height: 32,
          backgroundColor: "rgba(255, 255, 255, 0)",
          borderWidth: "1.5px",
        }}
      />

      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99999] mix-blend-difference bg-white rounded-full"
        style={{
          x: cursorXSpringDot,
          y: cursorYSpringDot,
          translateX: "-50%",
          translateY: "-50%",
          width: 8,
          height: 8,
          opacity: 1,
        }}
      />
    </>
  );
};

export default CustomCursor;
