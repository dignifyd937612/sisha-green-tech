import { innovationValues } from "@/data/our-solutions/innocvation";
import CommonHeroSection from "@/sections/about-us/CommonHeroSection";
import ValuesSection from "@/sections/about-us/ValuesSection";
import CertificationsSection from "@/sections/home/CertificationsSection";
import FAQSection from "@/sections/home/FAQSection";
import ProcessSection from "@/sections/home/ProcessSection";
import ConnectedApproachSection from "@/sections/our-solutions/ConnectedApproachSection";
import SolutionFeaturesSection from "@/sections/our-solutions/SolutionFeaturesSection";

const OurSolutionsPage = () => {
  return (
    <>
      <CommonHeroSection
        badgeText={"Our Solutions"}
        primaryHeadingText={"Clean technology."}
        secondaryHeadingText={"Connected possibilities."}
        descriptionText={
          "A complete engineering ecosystem for smarter mobility, better lighting and more intelligent energy."
        }
      />
      <ConnectedApproachSection />
      <SolutionFeaturesSection />
      <ValuesSection
        badgeText={"Real-world applications"}
        headingText={"Innovation across industries."}
        descriptionText={
          "Our approach supports different energy and mobility environments, with product decisions guided by the way each system will be used."
        }
        values={innovationValues}
        backgroundColor="#000000"
        headingColor="#ffffff"
        descriptionColor="#ffffff"
        cardBackgroundColor="#0A0B0D99"
        cardHeadingColor="#FF8C00"
        cardDescriptionColor="#ffffff"
        cardIconColor="#FF8C00"
      />
      <CertificationsSection />
      <ProcessSection />
      <FAQSection />
    </>
  );
};
export default OurSolutionsPage;
