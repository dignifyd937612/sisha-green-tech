"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus, ChevronRight } from "lucide-react";

export default function FAQItem({ question, answer, isOpen, onToggle, index }) {
  const buttonId = `faq-question-${index}`;
  const answerId = `faq-answer-${index}`;

  return (
    <div className="w-full">
      {/* Accordion Header */}
      <button
        id={buttonId}
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={answerId}
        className="group flex w-full items-center justify-between border border-[rgba(0,0,0,0.02)] bg-transparent p-[15px] text-left transition-colors duration-300"
      >
        {/* Plus / Minus Icon */}
        <span className="mr-[10px] inline-flex shrink-0 items-center">
          {isOpen ? (
            <Minus size={16} strokeWidth={2} className="text-[#FF8C00]" />
          ) : (
            <Plus
              size={16}
              strokeWidth={2}
              className="text-[#0A0B0D] transition-colors group-hover:text-[#FF8C00]"
            />
          )}
        </span>

        {/* Question */}
        <span
          className={`flex-1 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal transition-colors duration-300 ${isOpen ? "text-[#FF8C00]" : "text-[#0A0B0D] group-hover:text-[#FF8C00]"} `}
        >
          {question}
        </span>

        {/* Right Chevron */}
        <ChevronRight
          size={18}
          strokeWidth={2}
          className={`ml-[10px] shrink-0 transition-all duration-300 ${isOpen ? "rotate-90 text-[#FF8C00]" : "rotate-0 text-[#0A0B0D] group-hover:text-[#FF8C00]"} `}
        />
      </button>

      {/* Accordion Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={answerId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{
              duration: 0.3,
              ease: "easeInOut",
            }}
            className="overflow-hidden border border-[#EEEEEE] bg-transparent"
          >
            <div className="p-[15px] font-[family-name:var(--font-inter)] text-[16px] leading-[1.7] font-normal text-[#0A0B0D99]">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
