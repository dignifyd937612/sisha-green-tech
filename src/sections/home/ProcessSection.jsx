import ProcessStep from "@/components/home/ProcessStep";

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We listen to your requirements, understand your application and define the right product direction.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Our engineers develop the electronics, enclosure and intelligence around your specifications.",
  },
  {
    number: "03",
    title: "Prototype",
    description:
      "Working prototypes bring the concept to life so performance can be reviewed early.",
  },
  {
    number: "04",
    title: "Validate",
    description:
      "Electrical, thermal and functional checks help prepare your product for real-world conditions.",
  },
  {
    number: "05",
    title: "Deliver",
    description:
      "We align manufacturing and product support to your deployment and business needs.",
  },
];

export default function ProcessSection() {
  return (
    <section className="bg-[#FAFAFA] py-[20px] min-[768px]:max-[1024px]:py-[50px] min-[1025px]:py-[80px]">
      <div className="mx-auto max-w-[1300px]">
        <div className="px-[10px]">
          <p className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]">
            From possibility to product
          </p>

          <h2 className="mb-[20px] font-[family-name:var(--font-bricolage)] text-[25px] leading-[25px] font-semibold text-[#0A0B0D] min-[768px]:max-[1024px]:text-[40px] min-[768px]:max-[1024px]:leading-[40px] min-[1025px]:text-[60px] min-[1025px]:leading-[60px]">
            Your idea. Our shared journey.
          </h2>

          <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
            A clear, collaborative process with engineering at every step.
          </p>
        </div>

        <div className="mt-[20px] flex flex-wrap items-start">
          {processSteps.map((step) => (
            <ProcessStep key={step.number} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
}
