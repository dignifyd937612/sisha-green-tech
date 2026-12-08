import { signatureValues } from "@/data/oem-odm-manufacturing/signaturevalues";
import { integratedValues } from "@/data/technology-platform/integrated";
import { technologyPlatform } from "@/data/technology-platform/technologyPlatform";
import CommonHeroSection from "@/sections/about-us/CommonHeroSection";
import ValuesSection from "@/sections/about-us/ValuesSection";
import CertificationsSection from "@/sections/home/CertificationsSection";
import FAQSection from "@/sections/home/FAQSection";
import ProcessSection from "@/sections/home/ProcessSection";
import ApplicationsSection from "@/sections/oem-odm-manufacturing/ApplicationsSection";
import ConnectedApproachSection from "@/sections/our-solutions/ConnectedApproachSection";

const TechnologyPlatformPage = () => {
  return (
    <>
      <CommonHeroSection
        badgeText={"Technology Platform"}
        primaryHeadingText={"Smarter systems."}
        secondaryHeadingText={"One connected future."}
        descriptionText={
          "Intelligent controllers, lighting, energy storage and charging designed to work together."
        }
      />
      <ConnectedApproachSection
        badgeText="A connected energy ecosystem"
        headingText="The intelligence behind the infrastructure."
        descriptionText="SGT connects lighting, EV charging, sensors and energy data in a platform-oriented approach. Bringing systems together can make operations easier to monitor and decisions easier to understand."
      />
      <ApplicationsSection data={technologyPlatform} />
      <ValuesSection
        badgeText={"Information into action"}
        headingText={"An integrated view of energy."}
        descriptionText={
          "Integrated energy dashboards bring consumption and asset information into one operational view. The SGT platform approach includes lighting, EV charging, renewable energy and building-system data."
        }
        values={integratedValues}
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
                Integration without unnecessary silos.
              </h3>
              <p className="mt-5 font-[family-name:var(--font-inter)] text-[16px] text-white">
                Open interfaces and application-specific communication allow
                connected systems to share useful information. The supported
                protocol and software integration scope must be confirmed for
                the selected product.
              </p>
            </div>

            <div>
              <h3 className="font-[family-name:var(--font-bricolage)] text-[20px] text-[#FF8C00]">
                Security and operational thinking.
              </h3>
              <p className="mt-5 font-[family-name:var(--font-inter)] text-[16px] text-white">
                Connected energy systems require consideration of access
                control, communications protection and device updates. Define
                security and data responsibilities as part of the deployment
                architecture.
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
export default TechnologyPlatformPage;
