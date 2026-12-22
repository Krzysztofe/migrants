import ButtonLink from "@/components/shared/buttons/ButtonLink";
import Icon from "@/components/shared/Icon";
import SideBorder from "@/components/shared/SideBorder";
import { Metadata } from "next";
import SuspenseErrorBoundary from "@/components/shared/errors/SuspenseErrorBoundary";
import Image from "next/image";
import BlogListHome from "@/app/[locale]/_components/BlogListHome";
import AccentHeader from "@/components/shared/headers/AccentHeader";
import EventsLIst from "@/components/shared/posts/EventsLIst";
import { Post } from "../models/postModel";
import { getTranslations } from "next-intl/server";
import Columns from "@/components/shared/Columns";
import AccentHeaderSmall from "@/components/shared/headers/AccentHeaderSmall";

export const metadata: Metadata = {
  title: "Komisja Pracowników i Pracownic z Ameryki Łacińskiej w Polsce",
};

export default async function HomePage() {
  const t = await getTranslations("home");

  let upcomingEvents: Post[] = [];
  let pastEvents: Post[] = [];
  let news: Post[] = [];

  try {
    const [respNews, respEvents] = await Promise.all([
      fetch(
        `${process.env.API_BASE_URL}/posts?per_page=3&categories=5&_embed`,
        {
          next: {
            revalidate: 360,
            tags: ["posts-category-5"],
          },
        },
      ),
      fetch(
        `${process.env.API_BASE_URL}/posts?per_page=20&categories=7&_embed`,
        {
          next: {
            revalidate: 360,
            tags: ["posts-category-6"],
          },
        },
      ),
    ]);

    if (respEvents.ok) {
      const events: Post[] = await respEvents.json();

      const today = new Date().toISOString().split("T")[0];

      upcomingEvents = events
        .filter((post) => {
          const eventDate = post.meta?.event_date;
          return eventDate && eventDate >= today;
        })
        .sort((a, b) =>
          (a.meta?.event_date ?? "").localeCompare(b.meta?.event_date ?? ""),
        );

      pastEvents = events
        .filter((post) => {
          const eventDate = post.meta?.event_date;
          return eventDate && eventDate < today;
        })
        .sort((a, b) =>
          (b.meta?.event_date ?? "").localeCompare(a.meta?.event_date ?? ""),
        );
    }
    if (respNews.ok) {
      news = await respNews.json();
    }
  } catch (error) {
    console.error("Błąd pobierania wpisów:", error);
  }

  const columnsData = [
    {
      id: "1",
      subHeader: t("whatWeDoMessage-1"),
    },
    {
      id: "2",
      subHeader: (
        <>
          <p> {t("whatWeDoMessage-2")}</p>{" "}
          <p className="mt-8">{t("whatWeDoMessage-3")}</p>
        </>
      ),
    },
    {
      id: "3",
      subHeader: (
        <>
          <p> {t("whatWeDoMessage-4")}</p>{" "}
          <p className="mt-8">{t("whatWeDoMessage-5")}</p>
        </>
      ),
    },
  ];

  return (
    <>
      <section className="bg-[url('/images/hero.webp')] bg-cover bg-center">
        <div className="bg-black/30">
          <div className="container flex flex gap-10 py-24 ">
            <div className=" bg-accent max-w-[61rem] py-8 p-4 sm:px-24">
              <h1 className="text-xl text-white font-extrabold ">
                {t("heroHeader")}
              </h1>
              {/* <div className="my-6 text-lg text-white lg:w-2/3">
                {t("heroSubheader")}
              </div> */}
              {/* <div className="flex  sm:flex-row gap-6 mt-6">
                <ButtonLink
                  link={"contact"}
                  className="w-fit "
                  variant="primary-empty"
                >
                  {t("heroBtn")}
                </ButtonLink>
                <ButtonLink
                  link={"sign-in"}
                  className="w-fit "
                  variant="primary"
                >
                  Podpisz się
                </ButtonLink>
              </div> */}
            </div>
            {/* <div className=" flex justify-center items-center hidden xl:flex">
              <Image
                src="/icons/logo-black.png"
                alt="Logo"
                width={150}
                height={100}
                className="w-[400px] h-auto"
                priority
                unoptimized
              />
            </div> */}
          </div>
        </div>
      </section>
      <section>
        <div className="container py-24">
          <div className=" lg:flex  gap-10">
            <div className="flex-1 ">
              <AccentHeader message={t("whoWeAre")} className="!mb-10" />

              {/* <div className="relative h-100">
                <Image
                  src="/images/who-we-are-img.JPG"
                  alt="Demonstracja"
                  fill
                  className="object-cover"
                />
              </div> */}
              {/* <p className="text-xs text-right mb-10">Fot. Julia Różańska</p> */}
            </div>
            <div className="flex-1">
              <p className="mb-4">{t("whoWeAreMessage-1")}</p>
              <p className="">{t("whoWeAreMessage-2")}</p>
              {/* <p className="mt-8">
                Jak pokazują jednak doświadczenia związków zawodowych, w Polsce
                prawo do strajku mamy tylko na papierze. Wciąż podlegamy
                restrykcjom, które Jaruzelski wprowadził w stanie wojennym, żeby
                uniemożliwić strajki i złamać “Solidarność” lat 80. Nowe władze
                III RP z chęcią podtrzymały te restrykcje, gdy wprowadzały
                “nową” ustawę o rozwi...
              </p> */}
              {/* <ButtonLink
                link={"/about"}
                className="w-fit mt-8 h-fit font-bold text-accent flex items-center gap-3 border-b border-transparent hover:border-accent"
                variant="ghost"
              >
                Czytaj dalej{" "}
                {
                  <Icon
                    icon={"arrow"}
                    size={15}
                    className={`bg-accent -rotate-90 font-bold`}
                  />
                }
              </ButtonLink> */}
            </div>
          </div>
        </div>{" "}
        <div className="container">
          <SideBorder />
        </div>
      </section>
      <section>
        <div className="container grid gap-8 py-24">
          <AccentHeader message={t("whatWeDo")} className="!mb-10" />
          <Columns columns={columnsData} />
          <AccentHeaderSmall
            message={t("whatWeDoMessage-6")}
            className="text-lg"
          />
        </div>
      </section>
      <section>
        <div className="container py-24 grid grid-cols-1 items-stretch gap-20 md:grid-cols-2">
          <div className="relative min-h-[30rem] w-full">
            <Image
              src="/images/IMG_2.webp"
              alt="Demonstracja"
              fill
              unoptimized
              className="object-cover"
            />
          </div>

          <div>
            <AccentHeader message={t("joinUnion")} className="!mb-8" />
            <p>{t("joinUnionMessage")}</p>
          </div>
        </div>
      </section>

      <section>
        <div className="container py-24 flex flex-col lg:flex-row gap-20">
          <div className="lg:w-2/3">
            <AccentHeader message={t("perspectives")} className="!mb-8" />
            <div className="grid gap-4">
              <p className="">{t("perspectivesMessage-1")}</p>
              <p className="mb-4">{t("perspectivesMessage-2")}</p>
              <p className="flex gap-4 ">
                {" "}
                <Icon
                  icon={"check"}
                  size={20}
                  className={`!bg-accent shrink-0`}
                />{" "}
                {t("perspectivesMessage-3")}
              </p>
              <p className="flex  gap-4">
                {" "}
                <Icon
                  icon={"check"}
                  size={20}
                  className={`!bg-accent shrink-0`}
                />{" "}
                {t("perspectivesMessage-4")}
              </p>
              <p className=" flex  gap-4">
                {" "}
                <Icon
                  icon={"check"}
                  size={20}
                  className={`!bg-accent shrink-0`}
                />{" "}
                {t("perspectivesMessage-5")}
              </p>
              <p>{t("perspectivesMessage-6")}</p>
              <p>{t("perspectivesMessage-7")}</p>
            </div>
          </div>

          <div className="relative min-h-[30rem] lg:w-1/3">
            <Image
              src="/images/IMG_1.webp"
              alt="Demonstracja"
              fill
              unoptimized
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* <section>
        <div className="container">
          <SideBorder />
        </div>
        <div className="container-sm pb-12">
          <div className="lg:flex justify-between gap-4 pb-10 mt-12">
            <h2 className="text-xl">{t(`news`)}</h2>
            <ButtonLink link={"/news"} variant="underline">
              {t(`newsBtn`)}
              {
                <Icon
                  icon={"arrow"}
                  size={15}
                  className={`bg-accent -rotate-90`}
                />
              }
            </ButtonLink>
          </div>
          <SuspenseErrorBoundary
            size="lg"
            errorMessage="Błąd ładowania wpisów"
            loadingMessage="Ładowanie aktualności"
          >
            <ul className="grid lg:grid-cols-5 gap-8">
              {news.map((post, idx) => {
                const image = post._embedded?.["wp:featuredmedia"]?.[0];
                const category = post.categories[0];
                return (
                  <BlogListHome
                    key={post.id}
                    post={post}
                    image={image}
                    idx={idx}
                    category={category}
                  />
                );
              })}
            </ul>
          </SuspenseErrorBoundary>
        </div>
      </section> */}
      {/* <section>
        <div className="container">
          <SideBorder />
        </div>

        <div className="container-sm pb-30">
          <div className="lg:flex justify-between gap-4 pb-10 mt-12 mb-10">
            <h2 className="text-xl">{t(`upcoming`)}</h2>
            <ButtonLink
              link={"/upcoming"}
              className="w-fit font-bold h-fit mt-6 lg:mt-auto text-accent flex items-center gap-3 border-b border-transparent hover:border-accent"
              variant="ghost"
            >
              {t(`upcomingBtn`)}
              {
                <Icon
                  icon={"arrow"}
                  size={15}
                  className={`bg-accent -rotate-90`}
                />
              }
            </ButtonLink>
          </div>
          <SuspenseErrorBoundary
            size="lg"
            errorMessage="Błąd ładowania wpisów"
            loadingMessage="Ładowanie aktualności"
          >
            {
              <EventsLIst
                upcomingEvents={upcomingEvents}
                pastEvents={pastEvents}
              />
            }
          </SuspenseErrorBoundary>
        </div>
      </section> */}
    </>
  );
}
