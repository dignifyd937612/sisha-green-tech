"use client";

import { motion } from "framer-motion";

import DifferenceCard from "@/components/home/DifferenceCard";
import StatItem from "@/components/home/StatItem";
import { Star } from "lucide-react";

const stats = [
  {
    value: 3,
    title: "Core technology pillars",
  },
  {
    value: 5,
    title: "Clean-tech solution areas",
  },
  {
    value: 4,
    title: "EV charging applications",
  },
  {
    value: 1,
    title: "End-to-end engineering partner",
  },
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function DifferenceSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0A0B0D] py-[20px] min-[768px]:max-[1024px]:py-[50px] min-[1025px]:py-[80px]">
      <div className="pointer-events-none absolute right-[8%] top-[15%] -z-10">
        <Star size={320} strokeWidth={0.5} className="text-white/[0.035]" />
      </div>

      <div className="absolute inset-0 -z-10 bg-[#0A0B0D]/[0.88]" />

      <div className="mx-auto max-w-[1300px]">
        <div className="grid grid-cols-1 min-[1025px]:grid-cols-2">
          <div className="px-[10px]">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
            >
              The SGT difference
            </motion.p>

            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-[20px] font-[family-name:var(--font-bricolage)] text-[25px] leading-[25px] font-semibold text-white min-[768px]:max-[1024px]:text-[40px] min-[768px]:max-[1024px]:leading-[40px] min-[1025px]:text-[60px] min-[1025px]:leading-[60px]"
            >
              A partner for today. A vision for tomorrow.
            </motion.h2>

            <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-white">
              The right mix of engineering depth, collaborative thinking and a
              commitment to cleaner technology.
            </p>
          </div>

          <div aria-hidden="true" />
        </div>

        <div className="mt-[20px] overflow-hidden rounded-[20px] border border-[#FAFAFA38]">
          <div className="grid grid-cols-1 min-[1025px]:grid-cols-3">
            <DifferenceCard className="border-b border-[#FAFAFA38] min-[1025px]:border-r min-[1025px]:border-b-0" />

            <DifferenceCard className="border-b border-[#FAFAFA38] min-[1025px]:border-r min-[1025px]:border-b-0" />

            <DifferenceCard />
          </div>
        </div>
        <div className="mt-[20px] grid grid-cols-1 min-[768px]:grid-cols-2 min-[1025px]:mt-[30px] min-[1025px]:grid-cols-4">
          {stats.map((stat) => (
            <StatItem key={stat.title} value={stat.value} title={stat.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
