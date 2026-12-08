import { sustainability } from "@/data/about-us/sustainability";
import { signatureValues } from "@/data/oem-odm-manufacturing/signaturevalues";
import conceptsandprototyping from "@/data/rd-capabilities/conceptsandprototyping";
import { technologies } from "@/data/rd-capabilities/technologies";
import { toolkitPoints } from "@/data/rd-capabilities/toolkitpoint";
import CommonHeroSection from "@/sections/about-us/CommonHeroSection";
import ValuesSection from "@/sections/about-us/ValuesSection";
import CertificationsSection from "@/sections/home/CertificationsSection";
import ProcessSection from "@/sections/home/ProcessSection";
import ApplicationsSection from "@/sections/oem-odm-manufacturing/ApplicationsSection";
import ConnectedApproachSection from "@/sections/our-solutions/ConnectedApproachSection";

const RDCapabilitiesPage = () => {
  return (
    <>
      <CommonHeroSection
        badgeText={"rd-capabilities"}
        primaryHeadingText={"Ideas today."}
        secondaryHeadingText={"Intelligent products tomorrow."}
        descriptionText={
          "Multidisciplinary engineering that brings electronics, embedded intelligence and product design together."
        }
      />
      <ConnectedApproachSection
        badgeText="Innovation with purpose"
        headingText="A practical bridge from concept to product."
        descriptionText="Research and development at SGT is guided by real application needs. We connect power electronics, mechanical thinking and firmware to develop clean-tech products that work as a complete system."
      />
      <ValuesSection
        badgeText={"Our engineering toolkit"}
        headingText={"Depth across every product layer."}
        descriptionText={
          "A connected product needs a connected engineering approach. We consider hardware, software and physical design together."
        }
        values={toolkitPoints}
        backgroundColor="#FAFAFA"
      />
      <ApplicationsSection data={conceptsandprototyping} />

      <ValuesSection
        badgeText={"Technologies that connect"}
        headingText={"From LEDs to intelligent energy."}
        descriptionText={
          "Our clean-tech focus spans the technologies behind connected infrastructure."
        }
        values={technologies}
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
                Application-first collaboration.
              </h3>
              <p className="mt-5 font-[family-name:var(--font-inter)] text-[16px] text-white">
                We ask how the product will operate, where it will be installed
                and what it needs to connect to. These questions help define a
                useful engineering brief and focused development scope.
              </p>
            </div>

            <div>
              <h3 className="font-[family-name:var(--font-bricolage)] text-[20px] text-[#FF8C00]">
                An evolving innovation roadmap.
              </h3>
              <p className="mt-5 font-[family-name:var(--font-inter)] text-[16px] text-white">
                Connected controls, energy visibility and tighter system
                integration shape our approach to future products. Opportunities
                are explored around practical customer needs and cleaner
                technology.
              </p>
            </div>
          </div>
        }
      />

      <CertificationsSection />
      <ProcessSection />
    </>
  );
};
export default RDCapabilitiesPage;
