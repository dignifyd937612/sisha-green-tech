import { signatureValues } from "@/data/oem-odm-manufacturing/signaturevalues";
import { innovationValues } from "@/data/our-solutions/innocvation";
import CommonHeroSection from "@/sections/about-us/CommonHeroSection";
import ValuesSection from "@/sections/about-us/ValuesSection";
import CertificationsSection from "@/sections/home/CertificationsSection";
import FAQSection from "@/sections/home/FAQSection";
import ProcessSection from "@/sections/home/ProcessSection";
import ApplicationsSection from "@/sections/oem-odm-manufacturing/ApplicationsSection";
import PartnershipSection from "@/sections/oem-odm-manufacturing/PartnershipSection";

const OemOdmManufacturingPage = () => {
  return (
    <>
      <CommonHeroSection
        badgeText={"OEM/ODM MANUFACTURING"}
        primaryHeadingText={"Your vision."}
        secondaryHeadingText={"Engineered to life."}
        descriptionText={
          "Application-led manufacturing and customization for EV charging and energy technology."
        }
      />

      <PartnershipSection />
      <ApplicationsSection />
      <ValuesSection
        badgeText={"Your signature in every detail"}
        headingText={"Customization that goes beyond a logo."}
        descriptionText={
          "A tailored product can incorporate electronics, firmware, housing, connection options and branding. The level of customization depends on your platform and agreed development scope."
        }
        values={signatureValues}
        backgroundColor="#000000"
        headingColor="#ffffff"
        descriptionColor="#ffffff"
        cardBackgroundColor="#0A0B0D99"
        cardHeadingColor="#FF8C00"
        cardDescriptionColor="#ffffff"
        cardIconColor="#FF8C00"
        showBottomContent={true}
        showBottomDivider={true}
        bottomDividerColor="#FFFFFF38"
        bottomContent={
          <div className="grid grid-cols-1 gap-[20px] min-[1025px]:grid-cols-2">
            <div>
              <h3 className="font-[family-name:var(--font-bricolage)] text-[20px] text-[#FF8C00]">
                Quality starts long before production.
              </h3>
              <p className="mt-5 font-[family-name:var(--font-inter)] text-[16px] text-white">
                Design reviews, functional checks and prototype evaluation help
                identify issues before manufacturing. Environmental protection
                and applicable certification requirements should be defined for
                the chosen model and target market.
              </p>
            </div>

            <div>
              <h3 className="font-[family-name:var(--font-bricolage)] text-[20px] text-[#FF8C00]">
                Production-ready thinking at every stage.
              </h3>
              <p className="mt-5 font-[family-name:var(--font-inter)] text-[16px] text-white">
                Concept, design, prototype, testing and mass production form a
                connected development journey. Early attention to serviceability
                and manufacturing helps avoid unnecessary changes later.
              </p>
            </div>
          </div>
        }
      />
      <CertificationsSection />
      <ProcessSection />
      <FAQSection />
    </>
  );
};

export default OemOdmManufacturingPage;
