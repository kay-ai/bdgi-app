import type { ReactNode } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Outcomes } from "@/components/site/Outcomes";
import { HeroSlider } from "@/components/site/HeroSlider";
import { Photo } from "@/components/site/Photo";
import { PartnerLogos } from "@/components/site/PartnerLogos";
import { programmePhoto, type PhotoKey } from "@/content/photos";
import { listProgrammes } from "@/server/services/public";

export const revalidate = 300;

// The brief's programmes first; a database without them yet falls back to the next published ones.
const HOME_PROGRAMMES = ["national-schools-debate-championship", "media-and-information-literacy-fellowship", "edutracka", "oyo-policy-and-advocacy-lab"];
const SLIDES: PhotoKey[] = ["oyopalGroup", "nsdcSpeaker", "girlsLaughing", "milnyaSigns", "oyopalSelfie", "studentMic", "nsdcLeaders"];
const TONES = ["gold", "coral", "sky", "green"] as const;

type SliderLabels = { label: string; prev: string; next: string; pause: string; play: string; goTo: string; slide: string };

/**
 * Home, revision 7: bold, simple, playful and interactive (the client's words; notes in
 * .taste-skill/client-brief.md). White ground; gold, coral, sky and green as solid blocks. Six
 * screens, few words each: the catchphrase over sliding photographs, the numbers counting up, the
 * four programmes as colour cards, the four steps, the founder's message, three ways to take part.
 */
export default async function HomePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ hero?: string }>;
}) {
  const { locale } = await params;
  // Four hero layouts for the client to compare (/?hero=1 to /?hero=6); remove the other three once one is chosen.
  const heroParam = Number((await searchParams).hero);
  const hero = ([1, 2, 3, 4, 5, 6] as const).find((n) => n === heroParam) ?? 1;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const title = (
    <h1 id="hero-h" className="hero-play__title">
      {t.rich("hero.rich", {
        // The name is read out but not shown: the logo already says it.
        name: (c: ReactNode) => <span className="sr-only">{c}</span>,
        hl: (c: ReactNode) => <span className="mark">{c}</span>,
        ul: (c: ReactNode) => <span className="squiggle">{c}</span>,
      })}
    </h1>
  );
  const intro = <p className="hero-play__intro">{t("hero.intro")}</p>;
  const coach = (
    <Link href="/app/coach" className="btn btn--lg btn--gold hero-play__go">
      {t("hero.coach")}
    </Link>
  );
  const labels = t.raw("hero.slider") as SliderLabels;
  const slides = SLIDES.map((slot, i) => (
    <Photo key={slot} slot={slot} alt={t(`hero.slides.s${(i + 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7}`)} priority={i === 0} sizes="(max-width: 639px) 90vw, 76vw" />
  ));
  const tm = await getTranslations("nav.mega");

  const programmes = await listProgrammes();
  const picked = HOME_PROGRAMMES.map((slug) => programmes.find((p) => p.slug === slug)).filter(
    (p): p is NonNullable<typeof p> => !!p,
  );
  const homeProgrammes = [...picked, ...programmes.filter((p) => !picked.includes(p))].slice(0, 4);
  const to = await getTranslations("outcomes");
  const ways = [
    { href: "/join/student", title: tm("joinStudent"), line: tm("joinStudentLine") },
    { href: "/join/volunteer", title: tm("volunteer"), line: tm("volunteerLine") },
    { href: "/donate", title: tm("donate"), line: tm("donateLine") },
  ];

  return (
    <>
      {/* 1 · hero, in one of six layouts for the client to choose from (?hero=1 to 6; 1 when absent) */}
      <section className={`hero-play hero-play--v${hero}`} aria-labelledby="hero-h">
        {hero === 1 && (
          <>
            {/* 1 · the catchphrase with the intro beside it, then the photographs, the coach button in the bar under them */}
            <div className="wrap hero-top">
              {title}
              {intro}
            </div>
            <HeroSlider labels={labels} slides={slides} aside={coach} />
          </>
        )}
        {hero === 2 && (
          <>
            {/* 2 · split: the words in a column on the left, the photographs one at a time on the right */}
            <div className="wrap hsplit">
              <div className="hsplit__text">
                {title}
                {intro}
                {coach}
              </div>
              <div className="hsplit__media">
                <span className="hsplit__blob" aria-hidden="true" />
                <HeroSlider labels={labels} slides={slides} inset />
              </div>
            </div>
          </>
        )}
        {hero === 3 && (
          <>
            {/* 3 · over the photograph: one wide picture at a time, the words laid on it in white */}
            <div className="wrap hero-over">
              <HeroSlider labels={labels} slides={slides} inset />
              <div className="hero-over__text">
                {title}
                {intro}
                {coach}
              </div>
            </div>
          </>
        )}
        {hero === 4 && (
          <>
            {/* 4 · centred: the catchphrase, the intro and the button down the middle, the photographs sliding underneath */}
            <div className="wrap hero-centre">
              {title}
              {intro}
              {coach}
            </div>
            <HeroSlider labels={labels} slides={slides} />
          </>
        )}
        {hero === 5 && (
          <>
            {/* 5 · after Fòs Feminista: the photographs edge to edge under a wavy top, the words on them in white, and a
                white card rising over the bottom with one line about BGDI and three colour links */}
            <div className="hfive">
              <div className="hfive__photo">
                <HeroSlider labels={labels} slides={slides} inset />
                <div className="wrap hfive__text">
                  {title}
                  {intro}
                  {coach}
                </div>
              </div>
              <div className="wrap">
                <div className="hfive__card">
                  <h2 className="hfive__card-title">{t("hero.five.title")}</h2>
                  <p className="hfive__card-lead">{t("hero.five.lead")}</p>
                  <div className="hfive__links">
                    <Link href="/programmes" className="hfive__pill hfive__pill--green">
                      {t("hero.five.programmes")} <span aria-hidden="true">›</span>
                    </Link>
                    <Link href="/impact" className="hfive__pill hfive__pill--coral">
                      {t("hero.five.impact")} <span aria-hidden="true">›</span>
                    </Link>
                    <Link href="/about" className="hfive__pill hfive__pill--gold">
                      {t("hero.five.about")} <span aria-hidden="true">›</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
        {hero === 6 && (
          <>
            {/* 6 · after Women Donors Network: a dark panel, the catchphrase very large on the left, and a collage of
                three photographs in a circle, an arch and a rounded frame among striped colour blocks on the right */}
            <div className="hsix">
              <Photo slot="oyopalStage" alt="" sizes="100vw" className="hsix__bg" />
              <div className="wrap hsix__grid">
                <div className="hsix__text">
                  {title}
                  {intro}
                  {coach}
                </div>
                <div className="hsix__collage">
                  <span className="hsix__block hsix__block--sky" aria-hidden="true" />
                  <span className="hsix__block hsix__block--coral" aria-hidden="true" />
                  <span className="hsix__block hsix__block--gold" aria-hidden="true" />
                  <div className="hsix__frame hsix__frame--arch">
                    <Photo slot="girlsSmiling" alt={t("hero.six.alt1")} sizes="(max-width: 1023px) 60vw, 26vw" priority />
                  </div>
                  <div className="hsix__frame hsix__frame--circle">
                    <Photo slot="nsdcSpeaker" alt={t("hero.six.alt2")} sizes="(max-width: 1023px) 40vw, 16vw" />
                  </div>
                  <div className="hsix__frame hsix__frame--rect">
                    <Photo slot="milnyaSigns" alt={t("hero.six.alt3")} sizes="(max-width: 1023px) 40vw, 16vw" />
                  </div>
                  <p className="hsix__tag">{t("hero.six.tagline")}</p>
                </div>
              </div>
            </div>
          </>
        )}
      </section>

      {/* 2 · numbers: the headline figure, then more counting up in colour circles */}
      <section className="screen screen--mid" id="impact" aria-labelledby="impact-h">
        <div className="wrap">
          <div className="center-head">
            <h2 id="impact-h" className="d-h2">
              {to("title")}
            </h2>
          </div>
          <Outcomes />
          <p className="center-link">
            <Link href="/impact" className="link">
              {t("impact.link")}
            </Link>
          </p>
        </div>
      </section>

      {/* 3 · programmes: four colour cards; the photograph grows and the arrow turns on hover */}
      <section className="screen screen--mid" id="programmes" aria-labelledby="programmes-h">
        <div className="wrap">
          <div className="head-row">
            <div>
              <h2 id="programmes-h" className="d-h2">
                {t("programmes.title")}
              </h2>
              <p className="text-muted">{t("programmes.lead")}</p>
            </div>
            <Link href="/programmes" className="link">
              {t("programmes.link")}
            </Link>
          </div>
          <ul className="pcards" role="list">
            {homeProgrammes.map((p, i) => (
              <li key={p.slug}>
                <Link href={`/programmes/${p.slug}`} className={`pcard pcard--${TONES[i % 4]}`}>
                  <span className="pcard__photo">
                    <Photo slot={programmePhoto[p.slug] ?? "programmeOther"} alt="" sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 22vw" />
                  </span>
                  <span className="pcard__name">{p.nameEn}</span>
                  <span className="pcard__who">
                    {p.maxAge < 99 ? t("programmes.forWho", { min: p.minAge, max: p.maxAge }) : t("programmes.forEveryone")}
                  </span>
                  <span className="pcard__go" aria-hidden="true">
                    <ArrowUpRight size={22} strokeWidth={2.5} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3b · products: the two platforms BGDI builds, each a colour panel with its link */}
      <section className="screen screen--mid" id="products" aria-labelledby="products-h">
        <div className="wrap">
          <div className="head-row">
            <div>
              <h2 id="products-h" className="d-h2">
                {t("products.title")}
              </h2>
              <p className="text-muted">{t("products.lead")}</p>
            </div>
          </div>
          <ul className="prods" role="list">
            <li className="prod prod--sky">
              <h3 className="prod__name">EduTracka</h3>
              <p className="prod__tag">{t("products.edutracka.tagline")}</p>
              <p className="prod__body">{t("products.edutracka.body")}</p>
              <a href="https://edutracka.ai" className="btn btn--plain prod__go" target="_blank" rel="noopener noreferrer">
                {t("products.edutracka.link")}
                <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li className="prod prod--coral">
              <h3 className="prod__name">Debate Coach</h3>
              <p className="prod__tag">{t("products.coach.tagline")}</p>
              <p className="prod__body">{t("products.coach.body")}</p>
              <Link href="/app/coach" className="btn btn--plain prod__go">
                {t("products.coach.link")}
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* 4 · steps: four numbered circles on one dashed line */}
      <section className="screen screen--mid" id="steps" aria-labelledby="steps-h">
        <div className="wrap">
          <div className="head-row">
            <div>
              <h2 id="steps-h" className="d-h2">
                {t("steps.title")}
              </h2>
            </div>
            <Link href="/join" className="link">
              {t("hero.primary")}
            </Link>
          </div>
          <ol className="hops" role="list">
            {([1, 2, 3, 4] as const).map((n, i) => (
              <li key={n} className={`hop hop--${TONES[i]}`}>
                <span className="hop__n" aria-hidden="true">
                  {n}
                </span>
                <h3>{t(`steps.s${n}t`)}</h3>
                <p>{t(`steps.s${n}`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5 · the founder's message beside her portrait */}
      <section className="screen screen--mid" id="founder" aria-labelledby="founder-h">
        <div className="wrap">
          <div className="founder">
            <div className="founder__portrait">
              <span className="founder__blob founder__blob--coral" aria-hidden="true" />
              <span className="founder__blob founder__blob--gold" aria-hidden="true" />
              <div className="founder__photo">
                <Photo slot="founder" alt={t("founder.photoAlt")} sizes="(max-width: 1023px) 70vw, 36vw" />
              </div>
            </div>
            <figure className="founder__body">
              <h2 id="founder-h" className="founder__h">
                {t("founder.title")}
              </h2>
              <blockquote>
                <p>{t("founder.quote")}</p>
              </blockquote>
              <figcaption>
                <strong>{t("founder.name")}</strong>
                <span>{t("founder.role")}</span>
              </figcaption>
              <div>
                <Link href="/about/team" className="link">
                  {t("founder.link")}
                </Link>
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* 6 · partners: their logos on white tiles */}
      <section className="screen screen--mid" id="partners" aria-labelledby="partners-h">
        <div className="wrap">
          <div className="head-row">
            <div>
              <h2 id="partners-h" className="d-h2">
                {t("partners.title")}
              </h2>
              <p className="text-muted">{t("partners.lead")}</p>
            </div>
            <Link href="/partner" className="link">
              {t("partners.link")}
            </Link>
          </div>
          <PartnerLogos />
        </div>
      </section>

      {/* 7 · three ways to take part */}
      <section className="screen screen--mid" id="involved" aria-labelledby="involved-h">
        <div className="wrap">
          <div className="center-head">
            <h2 id="involved-h" className="d-h1">
              {t("involved.title")}
            </h2>
          </div>
          <ul className="ways" role="list">
            {ways.map((w, i) => (
              <li key={w.href}>
                <Link href={w.href} className={`way way--${TONES[i]}`}>
                  <span className="way__title">{w.title}</span>
                  <span className="way__line">{w.line}</span>
                  <span className="way__go" aria-hidden="true">
                    <ArrowUpRight size={26} strokeWidth={2.5} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
