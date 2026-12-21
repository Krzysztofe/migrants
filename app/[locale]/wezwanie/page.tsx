import { WageLanguageProvider } from "@/context/WageLanguageContext";
import PdfTemplate from "./_components/PdfTemplate";
import WageForm from "./_components/WageForm";
import WageLanguageSwitcher from "./_components/WageLanguageSwitcher";
import Warning from "./_components/Warning";
import FormLink from "./_components/SiteLink";
import SiteLink from "./_components/SiteLink";
import TopSection from "@/components/shared/TopSection";
import CallToAction from "@/components/shared/CallToAction";
import TranslateTopSection from "./_components/TranslateTopSection";
import CallTo from "@/components/shared/CallTo";

export const metadata = { title: "Wezwanie do zapłaty" };

export default function PageWezwanie() {
  return (
    <WageLanguageProvider>
      <TranslateTopSection />
      <section>
        <div className="container my-8">
          <WageLanguageSwitcher />
        </div>
      </section>

      <section className="mt-8">
        <div className="container flex flex-col gap-8 lg:flex-row">
          <WageForm />
        </div>
      </section>
      <section>
        <div className="container my-20">
          <Warning />
        </div>
      </section>
      <CallTo>
        <SiteLink />
      </CallTo>
    </WageLanguageProvider>
  );
}
