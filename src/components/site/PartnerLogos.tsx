import Image from "next/image";
import { partnerLogos } from "@/content/partners";

/** The partners' logos as a grid of white tiles that hop on hover. */
export function PartnerLogos() {
  return (
    <ul className="logos" role="list">
      {partnerLogos.map((l) => (
        <li key={l.file} className={l.dark ? "logos__tile logos__tile--dark" : "logos__tile"}>
          <Image src={`/img/partners/${l.file}`} alt={l.name} width={240} height={120} sizes="180px" />
        </li>
      ))}
    </ul>
  );
}
