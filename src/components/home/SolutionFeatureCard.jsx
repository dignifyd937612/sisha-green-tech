import { ArrowRight } from "lucide-react";

export default function SolutionFeatureCard({ title, description }) {
  return (
    <article className="m-[10px] rounded-[20px] border border-[#0A0B0D3D] bg-white p-[20px] transition-colors duration-300 hover:border-[#FF8C00]">
      <div className="grid grid-cols-1 items-stretch min-[768px]:grid-cols-[80%_20%]">
        <div className="px-[10px]">
          <h3 className="mb-[20px] font-[family-name:var(--font-bricolage)] text-[20px] leading-[25px] font-medium text-[#0A0B0D]">
            {title}
          </h3>

          <p className="mb-[20px] font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
            {description}
          </p>
        </div>

        <div className="flex items-center justify-center">
          <div className="m-[10px] flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full border border-[#0A0B0D] bg-[#FAFAFA] min-[768px]:m-[30px]">
            <ArrowRight
              size={18}
              strokeWidth={1.8}
              className="text-[#0A0B0D]"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
