"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { useLocale as useCurrentLocale } from "next-intl";
import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Locale, locales } from "../../data/locales";
import { SelectFieldController } from "../inputs/select-field/SelectFieldController";

const categorySelectOptions = [
  { floatingLabel: "PL", value: "pl" },
  { floatingLabel: "EN", value: "en" },
  { floatingLabel: "ES", value: "es" },
  { floatingLabel: "RU", value: "ru" },
  { floatingLabel: "TR", value: "tr" },
  { floatingLabel: "KA", value: "ka" },
];

type HeaderFormValues = {
  language: string;
};

const LanguageSelect = () => {
  const router = useRouter();
  const pathname = usePathname();

  const methods = useForm<HeaderFormValues>({
    defaultValues: {
      language: "pl",
    },
    mode: "onTouched",
  });

  const currentLocale = useCurrentLocale();

  useEffect(() => {
    methods.setValue("language", currentLocale);
  }, [currentLocale, methods]);

  const handleLanguageChange = (_name: string, value: string) => {
    if (!locales.includes(value as Locale)) return;

    let cleanPathname = pathname;
    const localePattern = new RegExp(`^/(?:${locales.join("|")})(?=/|$)`);

    while (localePattern.test(cleanPathname)) {
      cleanPathname = cleanPathname.replace(localePattern, "");
    }

    if (!cleanPathname) {
      cleanPathname = "/";
    }

    router.replace(cleanPathname, { locale: value });
  };

  return (
    <div>
      <FormProvider {...methods}>
        <form
          className="w-[6rem] m-auto [&_button]:!bg-transparent [&_button]:border-none [&_button]:font-semibold"
          onSubmit={(e) => e.preventDefault()}
        >
          <SelectFieldController
            name="language"
            options={categorySelectOptions.map(({ value, floatingLabel }) => ({
              value,
              label: floatingLabel,
            }))}
            onChangeAction={handleLanguageChange}
            isError={false}
          />
        </form>
      </FormProvider>
    </div>
  );
};

export default LanguageSelect;
