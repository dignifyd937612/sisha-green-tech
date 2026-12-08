import { Star } from "lucide-react";

export default function DifferenceCard({ className = "" }) {
  return (
    <article className={`p-[30px] ${className}`}>
      <div className="mb-[15px]">
        <span className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-[6px] bg-[#FF8C00] text-white">
          <Star size={21} fill="currentColor" strokeWidth={1.5} />
        </span>
      </div>

      <div>
        <h3 className="mb-[14px] font-[family-name:var(--font-bricolage)] text-[20px] leading-[25px] font-medium text-white">
          Engineering-first thinking
        </h3>

        <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-white">
          We approach each challenge with a practical understanding of
          electronics, intelligence and product performance.
        </p>
      </div>
    </article>
  );
}
