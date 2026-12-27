"use client";

import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";

export default function ReducedMotionConfig({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
