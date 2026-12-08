import { CircleDot } from "lucide-react";

function SpecificationPill({ item }) {
  return (
    <div
      style={{
        "--tablet-width": item.tabletWidth || "100%",
        "--desktop-width": item.desktopWidth || "100%",
      }}
      className="w-full min-[768px]:w-[var(--tablet-width)] min-[1025px]:w-[var(--desktop-width)]"
    >
      <span className="inline-flex items-center justify-center rounded-full border border-[#0A0B0D99] bg-transparent px-[25px] py-[10px] font-[family-name:var(--font-inter)] text-[12px] leading-normal font-normal whitespace-nowrap text-[#0A0B0D99] capitalize">
        {item.label}
      </span>
    </div>
  );
}

export default function EVChargerPlatformCard({
  title,
  description,
  specificationRows,
}) {
  return (
    <article className="m-[10px] h-full rounded-[20px] border border-[#0A0B0D3D] bg-[#FAFAFA] p-[20px]">
      {/* Original Icon Box */}
      <div className="flex flex-col gap-[15px]">
        {/* Icon */}
        <div>
          <CircleDot size={24} strokeWidth={2} className="text-[#FF8C00]" />
        </div>

        {/* Card Content */}
        <div>
          {/* Heading */}
          <h3 className="m-0 mb-[5px] font-[family-name:var(--font-bricolage)] text-[20px] leading-[25px] font-medium text-[#0A0B0D] max-[767px]:text-[20px] max-[767px]:leading-[20px] min-[768px]:max-[1024px]:text-[25px] min-[768px]:max-[1024px]:leading-[25px]">
            {title}
          </h3>

          {/* Description */}
          <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
            {description}
          </p>
        </div>
      </div>

      {/* Specification Rows */}
      {specificationRows.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className="mt-[10px] flex w-full flex-col min-[768px]:flex-row min-[768px]:flex-wrap"
        >
          {row.map((item) => (
            <SpecificationPill key={item.label} item={item} />
          ))}
        </div>
      ))}
    </article>
  );
}
