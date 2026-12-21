"use client";
import TopSection from "@/components/shared/TopSection";
import { useWageLanguage } from "@/context/WageLanguageContext";

const TranslateTopSection = () => {
  const { translations } = useWageLanguage();

  return (
    <TopSection
      header={translations.heading}
      paragraph={translations.description}
    />
  );
};

export default TranslateTopSection;
