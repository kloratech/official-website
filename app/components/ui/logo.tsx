import React from "react";
import { cn } from "@/lib/utils";

/** The pixel K, row by row. A = company stem, B = IT arm, D = agri arm, C = the spark. */
const K_ROWS = ["AA..BB", "AA.BB.", "AABB..", "AADD..", "AA.DD.", "AA..DC"];

/** Logo outlines (Tektur). Never retype the name in another font. */
const WORDMARK = "M48 0V-700H216V-361H312L410 -560H598L450 -301L608 0H418L317 -221H216V0ZM654 0V-700H822V0ZM904 -114V-446L1018 -560H1310L1424 -446V-114L1310 0H1018ZM1072 -134H1256V-426H1072ZM1506 0V-440L1626 -560H1908V-408H1674V0ZM1960 -120V-320L2306 -330V-420H1980V-560H2354L2474 -440V0H2080ZM2128 -228V-134H2306V-248ZM2564 -650 2732 -700V-540H2926V-400H2732V-140H2926V0H2684L2564 -120ZM2980 -114V-446L3094 -560H3490V-244H3148V-140H3470V0H3094ZM3148 -326 3348 -336V-432H3148ZM3564 -114V-446L3678 -560H4030V-408H3732V-152H4030V0H3678ZM4096 0V-700H4264V-560H4500L4620 -440V0H4452V-420H4264V0Z";
const PRODUCT = {
  pos: { d: "M5086 -248H5384V-602H5086ZM5500 -606V-244L5406 -150H5086V0H4970V-700H5406ZM5591 -94V-606L5685 -700H6067L6161 -606V-94L6067 0H5685ZM5709 -598V-102H6043V-598ZM6281 0V-102H6685V-294L6271 -327V-608L6363 -700H6791V-598H6387V-416L6801 -383V-92L6709 0Z", width: 783.8, height: 87, label: "Kloratech POS" },
  agri: { d: "M4931 0 5104 -700H5376L5549 0H5428L5388 -170H5092L5052 0ZM5112 -262H5368L5286 -604H5194ZM5650 140V40H6004V-80H5714L5616 -178V-462L5722 -560H6120V32L6012 140ZM5732 -460V-178H6004V-460ZM6232 0V-460L6332 -560H6626V-456H6348V0ZM6702 0V-560H6818V0ZM6702 -624V-714H6818V-624Z", width: 785.6, height: 90, label: "Kloratech Agri" },
} as const;

type Tone = "light" | "dark" | "mono";

/** light = for light backgrounds, dark = for midnight, mono = all white for violet or green. */
const TONES: Record<Tone, Record<"A" | "B" | "C" | "D" | "text", string>> = {
  light: { A: "#0d1030", B: "#4433ff", D: "#00854f", C: "#ffc83d", text: "#0d1030" },
  dark: { A: "#ffffff", B: "#a79eff", D: "#2ee6a0", C: "#ffc83d", text: "#ffffff" },
  mono: { A: "#ffffff", B: "#ffffff", D: "#ffffff", C: "#ffffff", text: "#ffffff" },
};

export const LogoPixels: React.FC<{ tone?: Tone; spark?: string }> = ({ tone = "light", spark }) => {
  const t = TONES[tone];
  return (
    <>
      {K_ROWS.flatMap((row, r) =>
        [...row].map((ch, c) =>
          ch === "." ? null : (
            <rect
              key={`${r}-${c}`}
              x={6.5 + c * 14.7}
              y={6.5 + r * 14.7}
              width="13.3"
              height="13.3"
              rx="1.6"
              fill={ch === "C" && spark ? spark : t[ch as "A" | "B" | "C" | "D"]}
              className="logo-px"
              style={{ "--i": c + r } as React.CSSProperties}
            />
          )
        )
      )}
    </>
  );
};

export const Logo: React.FC<{ tone?: Tone; product?: keyof typeof PRODUCT; className?: string }> = ({ tone = "light", product, className }) => {
  const p = product ? PRODUCT[product] : null;
  const spark = tone === "mono" ? (product === "pos" ? "#2ee6a0" : "#ffc83d") : undefined;
  return (
    <svg
      role="img"
      aria-label={p ? p.label : "Kloratech"}
      viewBox={`6.5 6.5 ${p ? p.width : 561.87} ${p ? p.height : 87}`}
      className={cn("block h-8 w-auto", className)}
    >
      <LogoPixels tone={tone} spark={spark} />
      <g transform="translate(109.61 84.80) scale(0.09943)" fill={TONES[tone].text}>
        <path d={WORDMARK} />
        {p && <path d={p.d} />}
      </g>
    </svg>
  );
};
