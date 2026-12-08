"use client";

import { motion } from "framer-motion";
import PillarCard from "@/components/home/PillarCard";

const pillars = [
  {
    number: "01",
    title: "OEM & ODM Manufacturing",
    description:
      "Your vision. Our engineering. Custom-built energy products, from the first concept to production at scale.",
    tags: ["2-Wheeler", "3-Wheeler", "Car", "DC Charching"],
    tagLayout: "oem",
    variant: "standard",
  },
  {
    number: "02",
    title: "Research & Development",
    description:
      "Turning ambitious ideas into practical innovation with intelligent design, rapid prototyping and rigorous testing.",
    tags: ["Product Design", "Prototyping", "Testing"],
    tagLayout: "research",
    variant: "standard",
  },
  {
    number: "03",
    title: "Technology Platform",
    description:
      "Connected technologies that bring smarter lighting, reliable charging and sustainable energy together.",
    tags: ["Smart Controllers", "Lighting", "BESS"],
    tagLayout: "technology",
    variant: "horizontal",
  },
];

export default function PillarsSection() {
  return (
    <section className="border-y border-[#0A0B0D14] bg-[#FAFAFA] py-[20px] min-[768px]:max-[1024px]:py-[50px] min-[1025px]:py-[80px]">
      <div className="mx-auto max-w-[1300px] p-[10px]">
        <div className="px-[10px]">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
          >
            One partner. Endless possibilities.
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-[20px] font-[family-name:var(--font-bricolage)] text-[25px] leading-[25px] font-semibold text-[#0A0B0D] min-[768px]:max-[1024px]:text-[40px] min-[768px]:max-[1024px]:leading-[40px] min-[1025px]:text-[60px] min-[1025px]:leading-[60px]"
          >
            Three pillars. One bigger vision.
          </motion.h2>

          <p className="mb-[20px] font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
            From an idea on paper to an intelligent product in the real world.
            We bring it all together.
          </p>
        </div>

        <div className="flex flex-wrap items-stretch">
          <div className="w-full min-[1025px]:w-[55%]">
            <PillarCard {...pillars[0]} />
          </div>

          <div className="w-full min-[1025px]:w-[45%]">
            <PillarCard {...pillars[1]} />
          </div>
        </div>

        <div className="mt-8 w-full">
          <PillarCard {...pillars[2]} />
        </div>
      </div>
    </section>
  );
}
