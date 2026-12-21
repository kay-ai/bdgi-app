import { Suspense, type ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { DesignPanel } from "@/components/site/DesignPanel";
import { getSettings, listProgrammes } from "@/server/services/public";

// Footer and contact details come from settings; refresh them every five minutes.
export const revalidate = 300;

const NAV_PROGRAMMES = ["debate-and-public-speaking", "inspire-her-future", "ibadan-schools-debate-competition", "eko-dara"];

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const t = await getTranslations("common");
  const tn = await getTranslations("nav.mega.lines");
  const [st, all] = await Promise.all([getSettings(["org_phone", "org_email", "org_city"]), listProgrammes()]);
  const programmes = NAV_PROGRAMMES.flatMap((slug) => {
    const p = all.find((x) => x.slug === slug);
    return p ? [{ slug, name: p.nameEn, line: tn(slug) }] : [];
  });
  return (
    <div className="site-wrap">
      <a href="#main" className="skip-link">
        {t("skip")}
      </a>
      <Header programmes={programmes} />
      <main id="main" className="site-main">{children}</main>
      {/* Temporary: the client's design settings panel (see DesignPanel.tsx). */}
      <Suspense fallback={null}>
        <DesignPanel />
      </Suspense>
      <Footer phone={String(st.org_phone ?? "")} email={String(st.org_email ?? "")} city={String(st.org_city ?? "")} />
    </div>
  );
}
