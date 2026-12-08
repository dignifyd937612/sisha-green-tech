"use client";

import { motion } from "framer-motion";

import ValueCard from "@/components/about-us/ValueCard";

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

const gridColumns = {
  1: "min-[1025px]:grid-cols-1",
  2: "min-[1025px]:grid-cols-2",
  3: "min-[1025px]:grid-cols-3",
  4: "min-[1025px]:grid-cols-4",
};

export default function ValuesSection({
  badgeText,
  headingText,
  descriptionText,
  values,

  backgroundColor = "#FFFFFF",
  backgroundTexture = null,
  backgroundSize = "35% auto",
  backgroundPosition = "center center",
  overlayColor = "transparent",

  badgeColor = "#FF8C00",
  headingColor = "#0A0B0D",
  descriptionColor = "#0A0B0D99",

  cardBackgroundColor = "#FAFAFA",
  cardBorderColor = "#0A0B0D3D",
  cardHeadingColor = "#0A0B0D",
  cardDescriptionColor = "#0A0B0D99",
  cardIconColor = "#FF8C00",

  showBottomContent = false,
  bottomContent = null,
  bottomContentClassName = "mt-[60px]",

  showBottomDivider = true,
  bottomDividerColor = "#FFFFFF38",

  spacingMode = "margin",
}) {
  const sectionSpacing =
    spacingMode === "padding"
      ? "py-[80px] max-[1024px]:py-[50px] max-[767px]:py-[20px]"
      : "max-[1024px]:my-[50px] max-[767px]:my-[20px]";

  return (
    <section
      style={{
        backgroundColor,
        backgroundImage: backgroundTexture
          ? `linear-gradient(${overlayColor}, ${overlayColor}), url(${backgroundTexture})`
          : undefined,
        backgroundSize: backgroundTexture
          ? `100% 100%, ${backgroundSize}`
          : undefined,
        backgroundPosition: backgroundTexture
          ? `center, ${backgroundPosition}`
          : undefined,
        backgroundRepeat: "no-repeat",
      }}
      className={`relative w-full ${sectionSpacing}`}
    >
      <div className="pt-25 pb-25 mx-auto max-w-[1300px]">
        <div className="px-[10px]">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ color: badgeColor }}
            className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] uppercase [word-spacing:2px]"
          >
            {badgeText}
          </motion.p>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ color: headingColor }}
            className="m-0 mb-[20px] font-[family-name:var(--font-bricolage)] text-[25px] leading-[25px] font-semibold min-[768px]:max-[1024px]:text-[40px] min-[768px]:max-[1024px]:leading-[40px] min-[1025px]:text-[60px] min-[1025px]:leading-[60px]"
          >
            {headingText}
          </motion.h2>

          <p
            style={{ color: descriptionColor }}
            className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal"
          >
            {descriptionText}
          </p>
        </div>

        <div
          className={`mt-[20px] grid grid-cols-1 ${gridColumns[values.length] || "min-[1025px]:grid-cols-1"} `}
        >
          {values.map((value) => (
            <div key={value.title} className="min-w-0">
              <ValueCard
                title={value.title}
                description={value.description}
                backgroundColor={cardBackgroundColor}
                borderColor={cardBorderColor}
                titleColor={cardHeadingColor}
                descriptionColor={cardDescriptionColor}
                iconColor={cardIconColor}
              />
            </div>
          ))}
        </div>

        {showBottomContent && bottomContent && (
          <>
            {showBottomDivider && (
              <div
                className="mt-[40px] w-full border-t"
                style={{ borderColor: bottomDividerColor }}
              />
            )}

            <div className={bottomContentClassName}>{bottomContent}</div>
          </>
        )}
      </div>
    </section>
  );
}
