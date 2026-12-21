import CallTo from "@/components/shared/CallTo";
import CallToAction from "@/components/shared/CallToAction";
import { useWageLanguage } from "@/context/WageLanguageContext";

const TranslateCallToAction = () => {
  const { translations } = useWageLanguage();
  const { title, header, description } = translations.copyLinkSection;

  return <CallTo>kkkk</CallTo>;
};

export default TranslateCallToAction;
