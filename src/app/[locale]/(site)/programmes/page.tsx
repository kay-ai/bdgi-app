import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Photo } from "@/components/site/Photo";
import { Close } from "@/components/site/Close";
import { programmePhoto } from "@/content/photos";
import { listProgrammes } from "@/server/services/public";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("programmes");
  return { title: t("title"), description: t("lead") };
}

// The programmes and initiatives in the client's brief (December 2026), as colour cards.
const MAIN = [
  "national-schools-debate-championship",
  "media-and-information-literacy-fellowship",
  "edutracka",
  "oyo-policy-and-advocacy-lab",
  "climate-education",
  "debate-coach",
];
const TONES = ["gold", "coral", "sky", "green"] as const;

export default async function ProgrammesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("programmes");
  const tc = await getTranslations("common");
  const all = await listProgrammes();
  const main = MAIN.map((slug) => all.find((p) => p.slug === slug)).filter((p): p is NonNullable<typeof p> => !!p);
  const other = all.filter((p) => !MAIN.includes(p.slug));
  const enrolling = all.find((p) => p.isEnrolling);

  return (
    <>
      <section className="screen" style={{ ["--h" as string]: 2 }} aria-labelledby="prog-h">
        <div className="wrap">
          <div className="section-head">
            <h1 id="prog-h" className="t-h1">
              {t("title")}
            </h1>
            <p className="t-lead">{t("lead")}</p>
          </div>
          <ul className="pcards pcards--3" role="list">
            {main.map((p, i) => (
              <li key={p.id}>
                <Link href={`/programmes/${p.slug}`} className={`pcard pcard--${TONES[i % 4]}`}>
                  <span className="pcard__photo">
                    <Photo slot={programmePhoto[p.slug] ?? "programmeOther"} alt="" sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 30vw" />
                  </span>
                  <h2 className="pcard__name">{p.nameEn}</h2>
                  <span className="pcard__who">{p.summaryEn}</span>
                  <span className="pcard__go" aria-hidden="true">
                    <ArrowUpRight size={22} strokeWidth={2.5} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {other.length > 0 && (
      <section className="screen" aria-labelledby="other-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="other-h" className="t-h2">
              {t("otherTitle")}
            </h2>
          </div>
          <ul className="rows" role="list">
            {other.map((p) => (
              <li key={p.id}>
                <Link href={`/programmes/${p.slug}`} className="group grid gap-1 md:grid-cols-[1fr_2fr] md:gap-6">
                  <span className="serif text-[24px]">
                    <span className="uline group-hover:[background-size:100%_1px]">{p.nameEn}</span>
                  </span>
                  <span className="text-muted">{p.summaryEn}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      )}

      <Close title={t("closeTitle", { name: enrolling?.nameEn ?? "" })} lead={t("closeLead")} cta={tc("joinProgramme")} href="/join/student" />
    </>
  );
}
