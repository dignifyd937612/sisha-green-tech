import SolutionFeatureSection from "@/components/our-solutions/SolutionFeatureSection";

import solutionFeatures from "@/data/our-solutions/solutionFeatures";

export default function SolutionFeaturesSection() {
  return (
    <section className="bg-[#FAFAFA] py-[80px] max-[1024px]:py-[50px] max-[767px]:py-[20px]">
      <div className="mx-auto max-w-[1300px]">
        <div className="flex flex-col">
          {solutionFeatures.map((feature, index) => (
            <div
              key={feature.id}
              className={`w-full ${index !== 0 ? "mt-[30px] max-[1024px]:mt-[10px]" : ""} `}
            >
              <SolutionFeatureSection {...feature} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
