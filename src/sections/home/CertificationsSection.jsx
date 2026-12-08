const certifications = [
  "DesignLights Consortium®",
  "ENERGY STAR",
  "ETL Listed",
  "FCC",
  "UL",
  "DLC",
];

const marqueeItems = Array.from({ length: 4 }, () => certifications).flat();

export default function CertificationsSection() {
  return (
    <section className="w-full py-[50px] max-[767px]:py-[20px]">
      <div className="mb-[20px] text-center font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#0A0B0D99] uppercase [word-spacing:2px]">
        Built on quality. Backed by globally recognized standards.
      </div>

      <div className="cert-marquee-wrapper w-full overflow-hidden whitespace-nowrap">
        <div className="cert-marquee-track flex w-max shrink-0 items-center">
          {marqueeItems.map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="cert-marquee-item flex  shrink-0 items-center font-[family-name:var(--font-bricolage)] text-[20px] leading-normal font-bold tracking-[-0.04em] text-[#0A0B0D99] uppercase"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
