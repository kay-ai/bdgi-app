import { getTranslations } from "next-intl/server";
import { CountUp } from "./CountUp";

const ITEMS = [
  { key: "people", plus: true, tone: "coral" },
  { key: "students", plus: true, tone: "sky" },
  { key: "schools", plus: false, tone: "green" },
  { key: "zones", plus: false, tone: "gold" },
] as const;

/**
 * BGDI's progress and outcomes, as the client's brief states them (December 2026): four colour
 * circles that count up when they come into view. Used on the home, about and impact pages.
 */
export async function Outcomes() {
  const t = await getTranslations("outcomes");
  return (
    <ul className="bubbles" role="list">
      {ITEMS.map((x) => (
        <li key={x.key} className={`bubble bubble--${x.tone}`}>
          <span className="bubble__n">
            <CountUp value={Number(t(`${x.key}.n`))} suffix={x.plus ? "+" : ""} />
          </span>
          <span className="bubble__label">
            <strong>{t(`${x.key}.label`)}</strong>
            <span>{t(`${x.key}.line`)}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
