export default function ProcessStep({ number, title, description }) {
  return (
    <div className="relative w-full px-[10px] min-[1025px]:w-1/5">
      <div className="relative">
        <div className="relative z-10 inline-flex">
          <span className="inline-flex items-center justify-center rounded-full border border-[#FF8C00] bg-[#FF8C0017] px-[10px] py-[12px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]">
            {number}
          </span>
        </div>

        <div
          aria-hidden="true"
          className="absolute top-[20px] left-[49px] z-0 w-[70%] py-[2px]"
        >
          <div className="w-full border-t border-[#0A0B0D5C]" />
        </div>

        <h3 className="mt-[20px] mb-[20px] font-[family-name:var(--font-bricolage)] text-[20px] leading-[25px] font-medium text-[#0A0B0D]">
          {title}
        </h3>

        <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
          {description}
        </p>
      </div>
    </div>
  );
}
