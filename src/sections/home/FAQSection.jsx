"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import FAQItem from "@/components/home/FAQItem";

const faqData = [
  {
    question: "Can SGT customize a product for our brand?",
    answer:
      "Yes. OEM and ODM collaboration can cover the product specification, electronics, firmware, enclosure and branding. Share your application and requirements so the team can discuss a suitable scope.",
  },
  {
    question: "Which clean-tech applications do you support?",
    answer:
      "SGT works across electric vehicle charging, smart LED lighting, sensor integration, intelligent controllers and battery energy storage. The solution is selected around your use case.",
  },
  {
    question: "Can you help from concept through production?",
    answer:
      "Our approach brings research, product design, prototyping, validation and manufacturing together. The exact workflow and deliverables are agreed for each project.",
  },
  {
    question: "How can I discuss a new project?",
    answer:
      "Use the enquiry form to prepare a message outlining your application, technical requirements and expected volumes. The SGT team can then review the project and recommend next steps.",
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

export default function FAQSection() {
  // Original HTML has active-default on the first question.
  const [activeIndex, setActiveIndex] = useState(0);

  const handleToggle = (index) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="my-[20px] min-[768px]:my-[50px] min-[1025px]:my-[80px]">
      <div className="mx-auto max-w-[1300px]">
        <div className="grid grid-cols-1 min-[1025px]:grid-cols-2">
          {/* LEFT COLUMN - FAQ INTRODUCTION */}
          <div className="px-[10px]">
            {/* Eyebrow */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
            >
              A little more clarity
            </motion.p>

            {/* Main Heading */}
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.1,
              }}
              className="m-0 mb-[20px] font-[family-name:var(--font-bricolage)] text-[25px] leading-[25px] font-semibold text-[#0A0B0D] min-[768px]:max-[1024px]:text-[40px] min-[768px]:max-[1024px]:leading-[40px] min-[1025px]:text-[60px] min-[1025px]:leading-[60px]"
            >
              Your questions. Answered.
            </motion.h2>

            {/* Description */}
            <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
              Everything you need to know about working with Sisha Green Tech.
              For anything else, our team is one message away.
            </p>
          </div>

          {/* RIGHT COLUMN - FAQ ACCORDION */}
          <div className="px-[10px]">
            <div className="w-full">
              {faqData.map((item, index) => (
                <FAQItem
                  key={item.question}
                  index={index}
                  question={item.question}
                  answer={item.answer}
                  isOpen={activeIndex === index}
                  onToggle={() => handleToggle(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
