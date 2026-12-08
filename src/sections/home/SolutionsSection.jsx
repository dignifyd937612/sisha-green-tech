"use client";

import { motion } from "framer-motion";

import SolutionCard from "@/components/home/SolutionCard";
import SolutionFeatureCard from "@/components/home/SolutionFeatureCard";
import ev_charging from "@/assets/home/smarter_solution/technology-platform.png";
import intellingent from "@/assets/home/smarter_solution/manufacturing.png";
import sensors from "@/assets/home/smarter_solution/research-development.png";
const solutions = [
  {
    img: ev_charging,
    title: "Advanced EV Charging",
    description:
      "Reliable charging solutions for two-wheelers, three-wheelers, cars and commercial fleets.",
  },
  {
    img: intellingent,
    title: "Intelligent Energy Storage",
    description:
      "Battery energy storage and smart controls that help make the most of clean power.",
  },
  {
    img: sensors,
    title: "Smart Lighting & Sensors",
    description:
      "Efficient LED lighting and connected sensors designed around your environment.",
  },
];

const featuredSolutions = [
  {
    title: "Advanced EV Charging",
    description:
      "Reliable charging solutions for two-wheelers, three-wheelers, cars and commercial fleets.",
  },
  {
    title: "Custom Product Engineering",
    description:
      "Create a product around your market, with tailored electronics, firmware, enclosure and branding.",
  },
];

const reveal = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function SolutionsSection() {
  return (
    <section className="bg-[#FAFAFA] py-[20px] min-[768px]:max-[1024px]:py-[50px] min-[1025px]:py-[80px]">
      <div className="mx-auto max-w-[1300px]">
        <div className="grid grid-cols-1 items-end min-[1025px]:grid-cols-2">
          <div className="px-[10px]">
            <motion.p
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
              className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
            >
              Purpose-built clean technology
            </motion.p>

            <motion.h2
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mb-[20px] font-[family-name:var(--font-bricolage)] text-[25px] leading-[25px] font-semibold text-[#0A0B0D] min-[768px]:max-[1024px]:text-[40px] min-[768px]:max-[1024px]:leading-[40px] min-[1025px]:text-[60px] min-[1025px]:leading-[60px]"
            >
              Smarter solutions. Meaningful impact.
            </motion.h2>

            <p className="mb-[20px] font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
              Practical innovation for the way we move, illuminate and power our
              world.
            </p>
          </div>

          <div className="flex items-start px-[10px] min-[1025px]:items-end min-[1025px]:justify-end">
            <div className="mt-0 min-[1025px]:mt-[30px]">
              <a
                href="#"
                className="inline-block font-[family-name:var(--font-inter)] text-[14px] leading-normal font-semibold text-[#0A0B0D] capitalize transition-colors duration-300 hover:text-[#FF8C00]"
              >
                View All Solutions →
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 min-[1025px]:grid-cols-3">
          {solutions.map((solution) => (
            <div key={solution.title} className="min-w-0">
              <SolutionCard {...solution} />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 min-[1025px]:grid-cols-2">
          {featuredSolutions.map((solution) => (
            <div key={solution.title} className="min-w-0">
              <SolutionFeatureCard {...solution} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
