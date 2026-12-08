"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";

function CounterNumber({ value }) {
  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  const count = useMotionValue(0);

  const roundedCount = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(count, value, {
      duration: 2,
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [isInView, value, count]);

  return <motion.span ref={ref}>{roundedCount}</motion.span>;
}

export default function StatItem({ value, title }) {
  return (
    <div className="px-[10px]">
      <div className="flex flex-col-reverse">
        <p className="m-0 flex justify-start font-[family-name:var(--font-inter)] text-[13px] leading-[2.5] font-semibold tracking-[2px] text-white uppercase [word-spacing:2px]">
          {title}
        </p>

        <div className="flex justify-start font-[family-name:var(--font-bricolage)] text-[20px] leading-[20px] font-medium text-[#FF8C00] min-[768px]:max-[1024px]:text-[25px] min-[768px]:max-[1024px]:leading-[25px] min-[1025px]:text-[30px] min-[1025px]:leading-[30px]">
          <CounterNumber value={value} />
        </div>
      </div>
    </div>
  );
}
