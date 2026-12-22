import ButtonLink from "./shared/buttons/ButtonLink";
import Icon from "./shared/Icon";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

const Footer = async () => {
  const t = await getTranslations("footer");

  return (
    <footer className="">
      <div className=" bg-accent text-white">
        <div className="container py-20">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            {" "}
            <p className="text-lg font-bold sm:border-r-2 pr-16">
              {t(`contact`)}{" "}
            </p>
            <div className="sm:pl-16">E-mail: komisja.latam@ozzip.pl</div>
            <div className="flex gap-4 sm:ml-auto">
              <ButtonLink
                link="https://www.facebook.com/STLPOL"
                target="_blank"
              >
                <Icon icon={"facebook"} size={40} className={`bg-white`} />
              </ButtonLink>
              <ButtonLink link="https://www.instagram.com/sindicatolatampl/">
                <Icon icon={"instagram"} size={40} className={`bg-white`} />
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
      <div className="container  py-20 flex flex-col gap-20 md:flex-row">
        <p className=" flex-2">{t("subheader")}</p>

        <div className="flex-1">
          <div className=" w-full">
            <Image
              src="/images/ministry.png"
              alt="Logo ministerstwa"
              width={1200}
              height={400}
              className="h-auto w-full"
              sizes="100vw"
            />
          </div>
          <p className="mt-10">{t("ministryMessage")}</p>
          <ButtonLink
            target="_blank"
            link={
              "https://www.gov.pl/web/rodzina/ogloszenie-konkursu-ofert-razem-mozemy-wiecej-w-ramach-resortowego-programu-aktywizacyjnego-dla-cudzoziemcow-na-rok-2026"
            }
            variant="underline"
            className="flex items-center gap-4 text-left"
          >
            {t("ministryLink")}
            {
              <Icon
                icon={"arrow"}
                size={15}
                className={`bg-accent -rotate-90`}
              />
            }
          </ButtonLink>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
