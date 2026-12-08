"use client";

import { motion } from "framer-motion";

import InsightCard from "@/components/home/InsightCard";
import Link from "next/link";

const insights = [
  {
    title: "Advanced EV Charging",
    description:
      "Reliable charging solutions for two-wheelers, three-wheelers, cars and commercial fleets.",
  },
  {
    title: "Advanced EV Charging",
    description:
      "Reliable charging solutions for two-wheelers, three-wheelers, cars and commercial fleets.",
  },
  {
    title: "Advanced EV Charging",
    description:
      "Reliable charging solutions for two-wheelers, three-wheelers, cars and commercial fleets.",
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

export default function InsightsSection() {
  return (
    <section className="bg-[#FAFAFA] py-[20px] min-[768px]:max-[1024px]:py-[50px] min-[1025px]:py-[80px]">
      <div className="mx-auto max-w-[1300px]">
        <div className="grid grid-cols-1 items-end min-[768px]:grid-cols-[80%_20%]">
          <div className="px-[10px]">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
            >
              Ideas. Insights. Innovation.
            </motion.p>

            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="m-0 font-[family-name:var(--font-bricolage)] text-[25px] leading-[25px] font-semibold text-[#0A0B0D] min-[768px]:max-[1024px]:text-[40px] min-[768px]:max-[1024px]:leading-[40px] min-[1025px]:text-[60px] min-[1025px]:leading-[60px]"
            >
              The brighter side of technology.
            </motion.h2>
          </div>

          <div className="flex items-start justify-start px-[10px] min-[768px]:items-end min-[768px]:justify-end">
            <div className="mt-0 min-[768px]:mt-[30px]">
              <Link
                href="#"
                className="inline-block font-[family-name:var(--font-inter)] text-[14px] leading-normal font-semibold text-[#0A0B0D] capitalize transition-colors duration-300 hover:text-[#FF8C00]"
              >
                Visit Our Blog →
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-1 min-[1025px]:grid-cols-3">
          {insights.map((insight, index) => (
            <div key={index} className="min-w-0">
              <InsightCard {...insight} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
