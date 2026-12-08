import Link from "next/link";

const tagWidths = {
  oem: [
    "basis-[48%] min-[768px]:basis-[18%] min-[1025px]:basis-[19%]",
    "basis-[50%] min-[768px]:basis-[18%] min-[1025px]:basis-[20%]",
    "basis-[31%] min-[768px]:basis-[12%] min-[1025px]:basis-[14%]",
    "basis-[55%] min-[1025px]:basis-[47%]",
  ],

  research: [
    "basis-full min-[768px]:basis-[22%] min-[1025px]:basis-[29%]",
    "basis-[50%] min-[768px]:basis-[19%] min-[1025px]:basis-[25%]",
    "basis-[50%] min-[1025px]:basis-[45.662%]",
  ],

  technology: [
    "basis-[54%] min-[768px]:basis-[25%] min-[1025px]:basis-[54%]",
    "basis-[45%] min-[768px]:basis-[16%] min-[1025px]:basis-[25%]",
    "basis-[50%] min-[1025px]:basis-[20.331%]",
  ],
};

function PillarContent({ number, title, description }) {
  return (
    <>
      <p className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]">
        {number}
      </p>

      <h3 className="mb-[20px] font-[family-name:var(--font-bricolage)] text-[20px] leading-[20px] font-medium text-[#0A0B0D] min-[768px]:max-[1024px]:text-[25px] min-[768px]:max-[1024px]:leading-[25px] min-[1025px]:text-[30px] min-[1025px]:leading-[30px]">
        {title}
      </h3>

      <p className="mb-[20px] font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
        {description}
      </p>
    </>
  );
}

function PillarTags({ tags, layout, align = "left" }) {
  const widths = tagWidths[layout];

  return (
    <div className="mt-[10px] flex w-full flex-row flex-wrap items-start">
      {tags.map((tag, index) => (
        <div
          key={tag}
          className={`flex shrink-0 ${widths[index]} ${align === "right" ? "justify-end" : "justify-start"} `}
        >
          <span className="inline-flex items-center justify-center rounded-full border border-[#0A0B0D99] bg-transparent px-[25px] py-[10px] font-[family-name:var(--font-inter)] text-[12px] leading-normal font-normal whitespace-nowrap text-[#0A0B0D99] capitalize">
            {tag}
          </span>
        </div>
      ))}
    </div>
  );
}

function ExploreLink({ align = "left" }) {
  return (
    <div className={`mt-[30px] ${align === "right" ? "flex justify-end" : ""}`}>
      <Link
        href="#"
        className="inline-block font-[family-name:var(--font-inter)] text-[14px] leading-normal font-semibold text-[#0A0B0D] capitalize transition-colors duration-300 hover:text-[#FF8C00]"
      >
        Explore Manufacturing→
      </Link>
    </div>
  );
}

export default function PillarCard({
  number,
  title,
  description,
  tags,
  tagLayout,
  variant = "standard",
}) {
  return (
    <article className="m-[10px] h-full rounded-[20px] border border-[#0A0B0D3D] bg-white p-[30px] transition-colors duration-300 hover:border-[#FF8C00]">
      {variant === "horizontal" ? (
        <div className="grid h-full grid-cols-1 items-center min-[1025px]:grid-cols-[60%_40%]">
          <div className="px-[10px]">
            <PillarContent
              number={number}
              title={title}
              description={description}
            />
          </div>

          <div className="px-[10px]">
            <PillarTags tags={tags} layout={tagLayout} align="right" />

            <ExploreLink align="right" />
          </div>
        </div>
      ) : (
        <>
          <PillarContent
            number={number}
            title={title}
            description={description}
          />

          <PillarTags tags={tags} layout={tagLayout} />

          <ExploreLink />
        </>
      )}
    </article>
  );
}
