"use client";

import { motion } from "framer-motion";

const integrationPoints = [
  {
    title: "Battery-led configuration",
    description:
      "Discuss CAN and other platform-specific vehicle interface needs.",
  },
  {
    title: "Physical connection",
    description:
      "Define cable length, connector configuration and installation constraints.",
  },
  {
    title: "Protection",
    description:
      "Confirm environmental and electrical protection for the selected model.",
  },
];

const comparisonRows = [
  {
    consideration: "Conversion",
    charging: "Conversion in the charging system / vehicle",
    dcCharging: "Power converted outside the battery",
  },
  {
    consideration: "Typical context",
    charging: "Conversion in the charging system / vehicle",
    dcCharging: "Higher-demand and shorter-dwell applications",
  },
  {
    consideration: "Selection",
    charging: "Conversion in the charging system / vehicle",
    dcCharging: "Battery acceptance rate and site capacity",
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

// Reusable integration detail
function IntegrationPoint({ title, description }) {
  return (
    <div className="mt-[10px] border-l-2 border-[#FF8C00] px-[10px]">
      <h3 className="mb-[20px] font-[family-name:var(--font-bricolage)] text-[20px] leading-[25px] font-medium text-[#0A0B0D] max-[767px]:text-[20px] max-[767px]:leading-[20px] min-[768px]:max-[1024px]:text-[25px] min-[768px]:max-[1024px]:leading-[25px]">
        {title}
      </h3>

      <p className="mt-[-10px] mb-0 font-[family-name:var(--font-inter)] text-[14px] leading-normal font-normal text-[#0A0B0D99]">
        {description}
      </p>
    </div>
  );
}

// AC / DC comparison panel
function ChargingComparison() {
  return (
    <div className="mt-[30px]">
      {/* Comparison Heading Panel */}
      <div className="rounded-t-[20px] border border-b-0 border-[#0A0B0D3D] bg-[#FAFAFA] p-[30px] max-[767px]:p-[20px]">
        <p className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]">
          AC vs DC
        </p>

        <h3 className="mb-[20px] font-[family-name:var(--font-bricolage)] text-[20px] leading-[25px] font-medium text-[#0A0B0D] max-[767px]:text-[20px] max-[767px]:leading-[20px] min-[768px]:max-[1024px]:text-[25px] min-[768px]:max-[1024px]:leading-[25px]">
          Compare charging approaches.
        </h3>

        <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
          AC charging relies on conversion within the vehicle or the relevant
          charging system. DC charging supplies converted power to the battery.
          The right architecture depends on the vehicle design, available power
          and operating use case.
        </p>
      </div>

      {/* Comparison Table */}
      <div className="overflow-hidden rounded-b-[20px] border border-[#0A0B0D3D] bg-white p-[30px] max-[767px]:p-[10px]">
        <div className="grid grid-cols-1 min-[768px]:grid-cols-3">
          {/* First Column - Considerations */}
          <div className="bg-white px-[10px]">
            {[
              "Consideration",
              "Conversion",
              "Typical context",
              "Selection",
            ].map((item) => (
              <h4
                key={item}
                className="mb-[20px] font-[family-name:var(--font-bricolage)] text-[16px] leading-[20px] font-medium text-[#0A0B0D] max-[767px]:text-[20px] max-[767px]:leading-[20px] min-[768px]:max-[1024px]:text-[20px] min-[768px]:max-[1024px]:leading-[25px]"
              >
                {item}
              </h4>
            ))}
          </div>

          {/* Second Column - Charging */}
          <div className="bg-white px-[10px]">
            <h4 className="mb-[20px] font-[family-name:var(--font-bricolage)] text-[16px] leading-[20px] font-medium text-[#0A0B0D] max-[767px]:text-[20px] max-[767px]:leading-[20px] min-[768px]:max-[1024px]:text-[20px] min-[768px]:max-[1024px]:leading-[25px]">
              Charging
            </h4>

            {comparisonRows.map((row, index) => (
              <p
                key={index}
                className="mb-[20px] font-[family-name:var(--font-inter)] text-[14px] leading-normal font-normal text-[#0A0B0D99]"
              >
                {row.charging}
              </p>
            ))}
          </div>

          {/* Third Column - DC Charging */}
          <div className="bg-white px-[10px]">
            <h4 className="mb-[20px] font-[family-name:var(--font-bricolage)] text-[16px] leading-[20px] font-medium text-[#0A0B0D] max-[767px]:text-[20px] max-[767px]:leading-[20px] min-[768px]:max-[1024px]:text-[20px] min-[768px]:max-[1024px]:leading-[25px]">
              DC Charging
            </h4>

            {comparisonRows.map((row, index) => (
              <p
                key={index}
                className="mb-[20px] font-[family-name:var(--font-inter)] text-[14px] leading-normal font-normal text-[#0A0B0D99]"
              >
                {row.dcCharging}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VehicleIntegrationSection() {
  return (
    <section className="my-[80px] max-[1024px]:my-[50px] max-[767px]:my-[20px]">
      <div className="mx-auto max-w-[1300px]">
        {/* Main Section Introduction */}
        <div className="px-[10px]">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
          >
            Engineered around the vehicle
          </motion.p>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-[20px] font-[family-name:var(--font-bricolage)] text-[25px] leading-[25px] font-semibold text-[#0A0B0D] min-[768px]:max-[1024px]:text-[40px] min-[768px]:max-[1024px]:leading-[40px] min-[1025px]:text-[60px] min-[1025px]:leading-[60px]"
          >
            Integration is more than a connector.
          </motion.h2>

          <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
            Align charging behaviour with the battery, vehicle communications
            and operating environment. A technically matched solution considers
            the full electrical architecture.
          </p>
        </div>

        {/* Three Engineering Points */}
        <div className="mt-[20px] grid grid-cols-1 min-[1025px]:grid-cols-3">
          {integrationPoints.map((point) => (
            <div key={point.title} className="min-w-0">
              <IntegrationPoint {...point} />
            </div>
          ))}
        </div>

        {/* AC / DC Comparison - Part of Same Original Section */}
        <ChargingComparison />
      </div>
    </section>
  );
}
