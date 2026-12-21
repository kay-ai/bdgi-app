import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Shape } from "@/components/site/Shape";
import { Close } from "@/components/site/Close";
import { TeamRow } from "@/components/site/TeamCard";
import { listTeam } from "@/server/services/public";
import { Outcomes } from "@/components/site/Outcomes";
import { Photo } from "@/components/site/Photo";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("about");
  return { title: t("title"), description: t("lead") };
}

const VALUES = ["best", "accountability", "leadership", "collaboration", "kindness"] as const;

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const to = await getTranslations("outcomes");
  const tf = await getTranslations("home.founder");
  const team = await listTeam();
  const leaders = team.filter((m) => m.group === "leadership").slice(0, 4);

  return (
    <>
      <section className="screen" aria-labelledby="about-h">
        <div className="wrap">
          <div className="grid12 flex-1 items-center">
            <div className="col-span-6 grid gap-6 self-start lg:col-span-5">
              <h1 id="about-h" className="t-h1">
                {t("title")}
              </h1>
              <p className="t-lead text-muted">{t("lead")}</p>
              <div>
                <Link href="/get-involved" className="btn">
                  {t("cta")}
                </Link>
              </div>
              <figure className="about-quote">
                <blockquote>
                  <p>{tf("quote")}</p>
                </blockquote>
                <figcaption>
                  <strong>{tf("name")}</strong>
                  <span>{tf("role")}</span>
                </figcaption>
              </figure>
              <dl className="about-facts">
                <div className="about-facts__item about-facts__item--coral">
                  <dt>{t("facts.foundedLabel")}</dt>
                  <dd>2019</dd>
                </div>
                <div className="about-facts__item about-facts__item--sky">
                  <dt>{t("facts.peopleLabel")}</dt>
                  <dd>20,000+</dd>
                </div>
                <div className="about-facts__item about-facts__item--green">
                  <dt>{t("facts.schoolsLabel")}</dt>
                  <dd>88</dd>
                </div>
              </dl>
            </div>
            <div className="col-span-6 lg:col-start-7">
              <Shape shape="arch" slot="founder" alt={t("founderAlt")} priority />
            </div>
          </div>
        </div>
      </section>

      <section className="screen screen--surface" aria-labelledby="story-h">
        <div className="wrap">
          <div className="grid12">
            <div className="col-span-6 lg:col-span-5">
              <h2 id="story-h" className="t-h2">
                {t("storyTitle")}
              </h2>
              <div className="story-photo">
                <Photo slot="girlsSmiling" alt={t("storyPhotoAlt")} sizes="(max-width: 1023px) 90vw, 40vw" />
              </div>
            </div>
            <div className="col-span-6 grid gap-6 lg:col-start-7">
              <p className="t-lead">{t("story1")}</p>
              <p>{t("story2")}</p>
              <p>{t("story3")}</p>
            </div>
          </div>
          <dl className="vm">
            <div className="vm__card vm__card--gold">
              <dt>{t("visionTitle")}</dt>
              <dd>{t("vision")}</dd>
            </div>
            <div className="vm__card vm__card--sky">
              <dt>{t("missionTitle")}</dt>
              <dd>{t("mission")}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="screen screen--mid" aria-labelledby="focus-h">
        <div className="wrap">
          <div className="center-head">
            <h2 id="focus-h" className="d-h2">
              {t("focusTitle")}
            </h2>
            <p className="t-lead text-muted">{t("focusLead")}</p>
          </div>
          <ul className="arts" role="list">
            {(["a", "r", "t", "s"] as const).map((k) => (
              <li key={k} className={`arts__item arts__item--${k}`}>
                <span className="arts__letter" aria-hidden="true">
                  {k.toUpperCase()}
                </span>
                <span className="arts__word">{t(`focus.${k}`)}</span>
              </li>
            ))}
          </ul>
          <div className="themes">
            <h3 className="themes__h">{t("themesTitle")}</h3>
            <ul className="pills" role="list">
              {(["education", "gender", "civic"] as const).map((k, i) => (
                <li key={k} className={`pill pill--${["gold", "coral", "sky"][i]}`}>
                  {t(`themes.${k}`)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="screen screen--mid" aria-labelledby="outcomes-h">
        <div className="wrap">
          <div className="center-head">
            <h2 id="outcomes-h" className="d-h2">
              {to("title")}
            </h2>
          </div>
          <Outcomes />
        </div>
      </section>

      <section className="screen" aria-labelledby="sdg-h">
        <div className="wrap">
          <div className="head-row">
            <div>
              <h2 id="sdg-h" className="d-h2">
                {t("sdgTitle")}
              </h2>
              <p className="text-muted">{t("sdgLead")}</p>
            </div>
          </div>
          <ul className="sdgs" role="list">
            {(["g4", "g5", "g10", "g13", "g16", "g17"] as const).map((g) => (
              <li key={g} className="sdg">
                <span className="sdg__n" aria-hidden="true">
                  {t(`sdgs.${g}.n`).replace("Goal ", "")}
                </span>
                <h3>
                  <span className="sr-only">{t(`sdgs.${g}.n`)}: </span>
                  {t(`sdgs.${g}.t`)}
                </h3>
                <p>{t(`sdgs.${g}.d`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="screen" aria-labelledby="values-h">
        <div className="wrap">
          <div className="grid12 flex-1 items-center">
            <div className="col-span-6 grid gap-8 self-start lg:col-span-5">
              <h2 id="values-h" className="t-h2">
                {t("valuesTitle")}
              </h2>
              <ul className="rows rows--tight" role="list">
                {VALUES.map((v) => (
                  <li key={v} className="grid gap-1">
                    <span className="font-medium">{t(`values.${v}.t`)}</span>
                    <span className="text-muted">{t(`values.${v}.d`)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-6 lg:col-start-7">
              <Shape shape="drop" slot="team" alt={t("photoAlt")} />
            </div>
          </div>
        </div>
      </section>

      <section className="screen" aria-labelledby="leaders-h">
        <div className="wrap">
          <div className="grid12 flex-1 items-center">
            <div className="col-span-6 grid gap-8 self-start lg:col-span-5">
              <h2 id="leaders-h" className="t-h2">
                {t("teamTitle")}
              </h2>
              <p className="text-muted">{t("teamLead", { count: team.length })}</p>
              {leaders.length > 0 && (
                <ul className="rows rows--tight" role="list">
                  {leaders.map((m) => (
                    <li key={m.id}>
                      <TeamRow name={m.name} title={m.titleEn} />
                    </li>
                  ))}
                </ul>
              )}
              <div>
                <Link href="/about/team" className="link">
                  {t("teamLink")}
                </Link>
              </div>
            </div>
            <div className="col-span-6 lg:col-start-7">
              <Shape shape="pebble" slot="volunteersArriving" alt={t("teamPhotoAlt")} />
            </div>
          </div>
        </div>
      </section>

      <Close title={t("closeTitle")} lead={t("closeLead")} cta={t("cta")} href="/get-involved" />
    </>
  );
}
