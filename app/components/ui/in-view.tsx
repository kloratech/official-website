"use client";

import React, { useEffect, useRef, useState } from "react";

/** Adds the class "is-in" the first time its content is on screen. */
export const InView: React.FC<{ children: React.ReactNode; className?: string; threshold?: number }> = ({ children, className = "", threshold = 0.35 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const eye = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); eye.disconnect(); } }, { threshold });
    eye.observe(ref.current);
    return () => eye.disconnect();
  }, [threshold]);
  return <div ref={ref} className={`${className} ${on ? "is-in" : ""}`}>{children}</div>;
};
