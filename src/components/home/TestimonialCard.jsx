import { Quote } from "lucide-react";

export default function TestimonialCard({ testimonial, name, designation }) {
  return (
    <article className="relative flex h-full flex-col rounded-[20px] bg-[#FAFAFA] px-[30px] py-[30px] text-center">
      <Quote
        size={20}
        fill="#FF8C00"
        stroke="#FF8C00"
        strokeWidth={1.5}
        className="absolute top-[15px] left-[15px] text-[#FF8C00]"
      />

      <div className="my-[10px] font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
        {testimonial}
      </div>

      <div className="flex flex-col items-center text-center">
        <h3 className="m-0 font-[family-name:var(--font-bricolage)] text-[18px] leading-[30px] font-medium text-[#0A0B0D]">
          {name}
        </h3>

        <h4 className="m-0 font-[family-name:var(--font-bricolage)] text-[13px] leading-[30px] font-medium text-[#0A0B0DB3]">
          {designation}
        </h4>
      </div>

      <Quote
        size={20}
        fill="#FF8C00"
        stroke="#FF8C00"
        strokeWidth={1.5}
        className="absolute right-[15px] bottom-[15px] rotate-180 text-[#FF8C00]"
      />
    </article>
  );
}
