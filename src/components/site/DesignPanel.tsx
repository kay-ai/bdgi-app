"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { Check, ChevronDown, Copy, Download, Mail, Pause, Play, RotateCcw, Settings2, X } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";

/**
 * Design panel (temporary, for the client's review). A round button on the right edge opens a
 * panel of picture tiles that change the live site at once: hero layout, fonts, heading size,
 * shapes, colours, buttons, heading highlight and motion. One section opens at a time. "Save"
 * keeps the choice in this browser; "Copy", "Download" and "Email" hand the settings to the
 * developer, who then makes them permanent and deletes this file with the matching "Design
 * panel" CSS block in globals.css.
 *
 * Shown in development, or anywhere once a visitor opens a page with ?design=on (remembered in
 * this browser; ?design=off hides it again). English only, as a review tool.
 */

type Opt = { id: string; label: string };
type FontOpt = Opt & { family?: string; weight?: number };

const HEROES: Opt[] = [
  { id: "1", label: "Bar" },
  { id: "2", label: "Split" },
  { id: "3", label: "Over photo" },
  { id: "4", label: "Centred" },
  { id: "5", label: "Card" },
  { id: "6", label: "Collage" },
];
// Playful heading fonts, after the sample sites' own (most are paid, so these are free lookalikes
// from Google Fonts, downloaded into public/fonts): Fòs Feminista's rounded Isidora and Education Above All's Greycliff (Nunito,
// Fredoka, Baloo 2), African Collaborative's chunky Bayard (Bagel Fat One, Lilita One), Women Donors
// Network's tall Kensington and Mulago's Neue Corp (Anton), plus two just for fun (Gluten, Shrikhand).
const HEAD_FONTS: FontOpt[] = [
  { id: "nunito", label: "Nunito" },
  { id: "fredoka", label: "Fredoka", family: "Fredoka", weight: 700 },
  { id: "baloo", label: "Baloo 2", family: "Baloo 2", weight: 800 },
  { id: "bagel", label: "Bagel Fat One", family: "Bagel Fat One", weight: 400 },
  { id: "lilita", label: "Lilita One", family: "Lilita One", weight: 400 },
  { id: "anton", label: "Anton", family: "Anton", weight: 400 },
  { id: "gluten", label: "Gluten", family: "Gluten", weight: 800 },
  { id: "shrikhand", label: "Shrikhand", family: "Shrikhand", weight: 400 },
];
// Text fonts the sample sites use: Inter (Fòs Feminista, Women Donors Network), DM Sans (Mulago,
// African Collaborative), Work Sans (Labhya).
const TEXT_FONTS: FontOpt[] = [
  { id: "nunitosans", label: "Nunito Sans" },
  { id: "inter", label: "Inter", family: "Inter" },
  { id: "dmsans", label: "DM Sans", family: "DM Sans" },
  { id: "worksans", label: "Work Sans", family: "Work Sans" },
];
// One self-hosted stylesheet (public/fonts/panel.css) for every preview, loaded when the panel first opens.
const FONTS_CSS = "/fonts/panel.css";

const SIZES: (Opt & { zoom: number; px: number })[] = [
  { id: "little", label: "Little", zoom: 0.72, px: 15 },
  { id: "small", label: "Small", zoom: 0.86, px: 19 },
  { id: "medium", label: "Medium", zoom: 1, px: 23 },
  { id: "large", label: "Large", zoom: 1.12, px: 28 },
  { id: "xlarge", label: "Very large", zoom: 1.26, px: 33 },
];
const SHAPES: (Opt & { n: number })[] = [
  { id: "minimal", label: "Minimal", n: 1 },
  { id: "average", label: "Average", n: 2 },
  { id: "dense", label: "Dense", n: 4 },
  { id: "vdense", label: "Very dense", n: 6 },
];
const PALETTES: (Opt & { swatch: string[]; vars?: Record<string, string> })[] = [
  { id: "bright", label: "Bright", swatch: ["#f2694b", "#5ab4e5", "#ffb800", "#17624a"] },
  {
    id: "deep",
    label: "Deep",
    swatch: ["#d9472a", "#2b86c6", "#f0a400", "#0e4a37"],
    vars: { "--p-coral": "#d9472a", "--p-sky": "#2b86c6", "--p-gold": "#f0a400", "--p-accent": "#f0a400", "--p-inv-action": "#f0a400", "--p-green-deep": "#0e4a37" },
  },
  {
    id: "soft",
    label: "Soft",
    swatch: ["#f7937c", "#8ccbee", "#ffcf4d", "#3c8a6c"],
    vars: { "--p-coral": "#f7937c", "--p-sky": "#8ccbee", "--p-gold": "#ffcf4d", "--p-accent": "#ffcf4d", "--p-inv-action": "#ffcf4d", "--p-green-deep": "#3c8a6c" },
  },
];
const BUTTONS: (Opt & { r: string })[] = [
  { id: "pill", label: "Pill", r: "999px" },
  { id: "rounded", label: "Rounded", r: "14px" },
  { id: "square", label: "Square", r: "4px" },
];
const EMPHASIS: Opt[] = [
  { id: "alternate", label: "Take turns" },
  { id: "marker", label: "Marker" },
  { id: "squiggle", label: "Squiggle" },
  { id: "none", label: "None" },
];
const MOTION: Opt[] = [
  { id: "on", label: "Moving" },
  { id: "off", label: "Still" },
];

type Config = {
  hero: string;
  headFont: string;
  textFont: string;
  headingSize: string;
  shapes: string;
  colours: string;
  buttons: string;
  emphasis: string;
  motion: string;
};
const DEFAULTS: Config = {
  hero: "1",
  headFont: "nunito",
  textFont: "nunitosans",
  headingSize: "medium",
  shapes: "average",
  colours: "bright",
  buttons: "pill",
  emphasis: "alternate",
  motion: "on",
};
const KEY = "bgdi-design";
const SHOW_KEY = "bgdi-design-panel";

// Extra shapes for the dense settings: a fixed set of spots in the section gutters, so each
// section gets the same marks every time (no random jumping as you switch).
const EXTRA = [
  { src: "disc", w: 40, left: "max(16px, calc(50% - 690px))", top: "62%" },
  { src: "squiggle", w: 150, right: "-30px", top: "30%", r: -8 },
  { src: "ring", w: 90, right: "max(14px, calc(50% - 700px))", top: "78%" },
  { src: "half", w: 90, left: "-20px", top: "8%", r: 90 },
  { src: "dots", w: 80, left: "max(10px, calc(50% - 712px))", top: "40%" },
  { src: "zigzag", w: 130, right: "max(-20px, calc(50% - 740px))", top: "6%", r: 8 },
  { src: "blob", w: 60, right: "max(20px, calc(50% - 690px))", top: "52%" },
  { src: "plus", w: 46, left: "max(24px, calc(50% - 680px))", top: "86%", r: 20 },
];
const ASPECT: Record<string, number> = { disc: 1, squiggle: 3.6, ring: 1, half: 2, dots: 1, zigzag: 3.3, blob: 1.1, plus: 1 };

function ensureFonts() {
  if (document.getElementById("dp-fonts")) return;
  const link = document.createElement("link");
  link.id = "dp-fonts";
  link.rel = "stylesheet";
  link.href = FONTS_CSS;
  document.head.appendChild(link);
}

function apply(c: Config) {
  const root = document.documentElement;
  const head = HEAD_FONTS.find((f) => f.id === c.headFont);
  const text = TEXT_FONTS.find((f) => f.id === c.textFont);
  if (head?.family || text?.family) ensureFonts();
  if (head?.family) {
    root.style.setProperty("--font-head", `"${head.family}"`);
    root.style.setProperty("--hw", String(head.weight ?? 800));
    root.dataset.headfont = c.headFont;
  } else {
    root.style.removeProperty("--font-head");
    root.style.removeProperty("--hw");
    delete root.dataset.headfont;
  }
  if (text?.family) root.style.setProperty("--font-text", `"${text.family}"`);
  else root.style.removeProperty("--font-text");

  root.style.setProperty("--hz", String(SIZES.find((s) => s.id === c.headingSize)?.zoom ?? 1));

  for (const p of PALETTES) for (const k of Object.keys(p.vars ?? {})) root.style.removeProperty(k);
  const pal = PALETTES.find((p) => p.id === c.colours);
  for (const [k, v] of Object.entries(pal?.vars ?? {})) root.style.setProperty(k, v);

  root.style.setProperty("--r-btn", BUTTONS.find((b) => b.id === c.buttons)?.r ?? "999px");
  root.dataset.shapes = c.shapes;
  root.dataset.emphasis = c.emphasis;
  root.dataset.motion = c.motion;

  // Extra shapes for Dense (two more a section) and Very dense (four more).
  document.querySelectorAll(".xdoodle").forEach((n) => n.remove());
  const extra = c.shapes === "dense" ? 2 : c.shapes === "vdense" ? 4 : 0;
  if (extra) {
    const sections = document.querySelectorAll<HTMLElement>(".site-main > section:not(.hero-play):not(.hero-photo)");
    sections.forEach((s, i) => {
      for (let k = 0; k < extra; k++) {
        const d = EXTRA[(i * 3 + k) % EXTRA.length];
        if (!d) continue;
        const span = document.createElement("span");
        span.className = "xdoodle";
        span.setAttribute("aria-hidden", "true");
        span.style.backgroundImage = `url(/img/doodles/${d.src}.svg)`;
        span.style.setProperty("--xw", `${d.w}px`);
        span.style.aspectRatio = String(ASPECT[d.src] ?? 1);
        if (d.left) span.style.left = d.left;
        if (d.right) span.style.right = d.right;
        span.style.top = d.top;
        span.style.setProperty("--dr", `${d.r ?? 0}deg`);
        span.style.animationDelay = `${-k * 1.7}s`;
        s.appendChild(span);
      }
    });
  }
}

function readSaved(): Partial<Config> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}") as Partial<Config>;
  } catch {
    return {};
  }
}

const label = <T extends Opt>(list: T[], id: string) => list.find((o) => o.id === id)?.label ?? id;

function describe(c: Config) {
  return {
    hero: `${c.hero} · ${label(HEROES, c.hero)}`,
    headingFont: label(HEAD_FONTS, c.headFont),
    textFont: label(TEXT_FONTS, c.textFont),
    headingSize: label(SIZES, c.headingSize),
    shapes: label(SHAPES, c.shapes),
    colours: label(PALETTES, c.colours),
    buttons: label(BUTTONS, c.buttons),
    headingHighlight: label(EMPHASIS, c.emphasis),
    motion: label(MOTION, c.motion),
  };
}

// A little page with its shapes, for the Shapes tiles.
const SHAPE_SPOTS = [
  { x: 8, y: 8, c: "#5ab4e5", s: "circle" },
  { x: 74, y: 30, c: "#f2694b", s: "half" },
  { x: 70, y: 4, c: "#ffb800", s: "ring" },
  { x: 6, y: 34, c: "#17624a", s: "circle" },
  { x: 40, y: 2, c: "#f2694b", s: "ring" },
  { x: 42, y: 38, c: "#5ab4e5", s: "half" },
];
function ShapesPic({ n }: { n: number }) {
  return (
    <svg viewBox="0 0 96 52" className="dtile__svg" aria-hidden="true">
      <rect x="22" y="14" width="52" height="5" rx="2.5" fill="#1a1712" />
      <rect x="22" y="24" width="40" height="3.5" rx="1.75" fill="#c9c4bb" />
      <rect x="22" y="31" width="34" height="3.5" rx="1.75" fill="#c9c4bb" />
      {SHAPE_SPOTS.slice(0, n).map((p, i) =>
        p.s === "circle" ? (
          <circle key={i} cx={p.x + 6} cy={p.y + 6} r="6" fill={p.c} />
        ) : p.s === "ring" ? (
          <circle key={i} cx={p.x + 6} cy={p.y + 6} r="4.5" fill="none" stroke={p.c} strokeWidth="3" />
        ) : (
          <path key={i} d={`M${p.x} ${p.y + 12}a8 8 0 0 1 16 0z`} fill={p.c} />
        ),
      )}
    </svg>
  );
}

export function DesignPanel() {
  const pathname = usePathname();
  const router = useRouter();
  const params = useSearchParams();
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<keyof Config | null>("hero");
  const [cfg, setCfg] = useState<Config>(DEFAULTS);
  const [note, setNote] = useState<string | null>(null);
  const isHome = pathname === "/";

  // Decide whether to show the panel, and load the saved settings.
  useEffect(() => {
    const flag = params.get("design");
    try {
      if (flag === "on") localStorage.setItem(SHOW_KEY, "1");
      if (flag === "off") localStorage.removeItem(SHOW_KEY);
    } catch {}
    let on = process.env.NODE_ENV !== "production";
    try {
      on = on || localStorage.getItem(SHOW_KEY) === "1";
    } catch {}
    if (flag === "off") on = false;
    setEnabled(on);
    if (!on) return;
    const saved = { ...DEFAULTS, ...readSaved() };
    const urlHero = params.get("hero");
    if (urlHero && HEROES.some((h) => h.id === urlHero)) saved.hero = urlHero;
    setCfg(saved);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Apply on every change, and again after each page change (new sections need their extra shapes).
  useEffect(() => {
    if (!enabled) return;
    const id = window.setTimeout(() => apply(cfg), 30);
    return () => window.clearTimeout(id);
  }, [cfg, enabled, pathname, params]);

  // The hero layout is chosen by the server from ?hero=; keep the home page's address in step.
  useEffect(() => {
    if (!enabled || !isHome) return;
    if ((params.get("hero") ?? "1") !== cfg.hero) router.replace(`/?hero=${cfg.hero}`, { scroll: false });
  }, [cfg.hero, enabled, isHome, params, router]);

  useEffect(() => {
    if (open) ensureFonts();
  }, [open]);

  const set = useCallback(<K extends keyof Config>(k: K, v: Config[K]) => setCfg((c) => ({ ...c, [k]: v })), []);

  const flash = (msg: string) => {
    setNote(msg);
    window.setTimeout(() => setNote(null), 2200);
  };

  const exportText = useMemo(
    () =>
      JSON.stringify(
        { site: "Black Girl's Dream Initiative", chosen: describe(cfg), settings: cfg, savedAt: new Date().toISOString() },
        null,
        2,
      ),
    [cfg],
  );

  if (!enabled) return null;

  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(cfg));
      flash("Saved in this browser");
    } catch {
      flash("Could not save in this browser");
    }
  };
  const reset = () => {
    setCfg({ ...DEFAULTS });
    try {
      localStorage.removeItem(KEY);
    } catch {}
    flash("Back to the current design");
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(exportText);
      flash("Settings copied");
    } catch {
      flash("Copy failed: use Download");
    }
  };
  const download = () => {
    const blob = new Blob([exportText], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "bgdi-design-settings.json";
    a.click();
    URL.revokeObjectURL(a.href);
    flash("Settings downloaded");
  };
  const email = () => {
    const body = encodeURIComponent(`Here are the design settings I chose:\n\n${exportText}`);
    window.location.href = `mailto:?subject=${encodeURIComponent("BGDI website design settings")}&body=${body}`;
  };

  // One section of picture tiles. Only one is open at a time; its header shows the current choice.
  const block = <T extends Opt>(k: keyof Config, title: string, list: T[], cols: 2 | 3, tile: (o: T) => ReactNode, hint?: string) => {
    const isOpen = section === k;
    return (
      <section className="dsec" key={k}>
        <button type="button" className="dsec__head" aria-expanded={isOpen} onClick={() => setSection(isOpen ? null : k)}>
          <span className="dsec__title">{title}</span>
          <span className="dsec__now">{label(list, cfg[k])}</span>
          <ChevronDown size={18} aria-hidden="true" className="dsec__chev" />
        </button>
        {isOpen && (
          <div className="dsec__body">
            {hint && <p className="dsec__hint">{hint}</p>}
            <div className={`dtiles dtiles--${cols}`}>
              {list.map((o) => (
                <button key={o.id} type="button" className="dtile" aria-pressed={cfg[k] === o.id} onClick={() => set(k, o.id)}>
                  <span className="dtile__pic">{tile(o)}</span>
                  <span className="dtile__label">{o.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>
    );
  };

  return (
    <>
      <button
        type="button"
        className="dpanel__toggle"
        aria-expanded={open}
        aria-controls="design-panel"
        onClick={() => setOpen((v) => !v)}
        title="Design settings"
      >
        {open ? <X size={22} aria-hidden="true" /> : <Settings2 size={22} aria-hidden="true" />}
        <span className="sr-only">{open ? "Close design settings" : "Open design settings"}</span>
      </button>
      {open && (
        <aside id="design-panel" className="dpanel" aria-label="Design settings">
          <div className="dpanel__head">
            <p className="dpanel__title">Design settings</p>
            <p className="dpanel__lead">Tap a picture to try it on the page.</p>
          </div>
          <div className="dpanel__body">
            {block(
              "hero",
              "Hero",
              HEROES,
              2,
              (o) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`/img/design-panel/hero-${o.id}.jpg`} alt="" width={360} height={225} className="dtile__shot" />
              ),
              isHome ? undefined : "Shows on the home page.",
            )}
            {block("headFont", "Heading font", HEAD_FONTS, 2, (o) => (
              <span
                className="dtile__font"
                style={o.family ? { fontFamily: `"${o.family}"`, fontWeight: o.weight } : { fontFamily: "var(--font-head)", fontWeight: 900 }}
              >
                Dream big
              </span>
            ))}
            {block("textFont", "Text font", TEXT_FONTS, 2, (o) => (
              <span className="dtile__text" style={o.family ? { fontFamily: `"${o.family}"` } : { fontFamily: "var(--font-text)" }}>
                Girls learn, lead and shape the future.
              </span>
            ))}
            {block("headingSize", "Heading size", SIZES, 3, (o) => (
              <span className="dtile__size" style={{ fontSize: o.px }}>
                Aa
              </span>
            ))}
            {block("shapes", "Shapes", SHAPES, 2, (o) => <ShapesPic n={o.n} />)}
            {block("colours", "Colours", PALETTES, 3, (o) => (
              <span className="dtile__swatch">
                {o.swatch.map((c) => (
                  <i key={c} style={{ background: c }} />
                ))}
              </span>
            ))}
            {block("buttons", "Buttons", BUTTONS, 3, (o) => (
              <span className="dtile__btn" style={{ borderRadius: o.r }}>
                Donate
              </span>
            ))}
            {block("emphasis", "Heading highlight", EMPHASIS, 2, (o) => (
              <span className="dtile__word">
                <span className={o.id === "marker" || o.id === "alternate" ? "dtile__mark" : undefined}>quality</span>{" "}
                <span className={o.id === "squiggle" || o.id === "alternate" ? "dtile__wave" : undefined}>education</span>
              </span>
            ))}
            {block("motion", "Motion", MOTION, 2, (o) => (
              <span className="dtile__motion">{o.id === "on" ? <Play size={22} aria-hidden="true" /> : <Pause size={22} aria-hidden="true" />}</span>
            ))}
          </div>
          <div className="dpanel__foot">
            <button type="button" className="dpanel__save" onClick={save}>
              <Check size={18} aria-hidden="true" /> Save
            </button>
            <div className="dpanel__row">
              <button type="button" className="dpanel__act" onClick={copy}>
                <Copy size={16} aria-hidden="true" /> Copy
              </button>
              <button type="button" className="dpanel__act" onClick={download}>
                <Download size={16} aria-hidden="true" /> Download
              </button>
              <button type="button" className="dpanel__act" onClick={email}>
                <Mail size={16} aria-hidden="true" /> Email
              </button>
              <button type="button" className="dpanel__act" onClick={reset}>
                <RotateCcw size={16} aria-hidden="true" /> Reset
              </button>
            </div>
            <p className="dpanel__note" role="status" aria-live="polite">
              {note ?? "\u00a0"}
            </p>
          </div>
        </aside>
      )}
    </>
  );
}
