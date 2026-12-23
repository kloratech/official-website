import React from "react";
import type { OfferingId } from "@/lib/constants";
import { Block, Person, Shelf, delay, route } from "@/app/components/ui/iso";

const FLOW = route([1.4, 3], [3, 3], [3, 1.2], [4.8, 1.2]);
const FLOW_TWO = route([1.4, 3], [3, 3], [3, 4.8], [4.8, 4.8]);

/** One small 3D pixel scene for each service, standing on the same square base. */
export const ServiceArt: React.FC<{ id: OfferingId }> = ({ id }) => (
  <svg viewBox="-135 -74 270 224" aria-hidden="true" className="mx-auto block w-full max-w-sm">
    <Block at={[0, 0, -0.45]} size={[5.5, 5.5, 0.45]} paint="base" />

    {/* A customer finds the business online while the owner stands by */}
    {id === "website" && (
      <>
        <Block at={[0.7, 1.2, 0]} size={[4, 0.35, 3]} paint="white" />
        <Block at={[0.7, 1.55, 2.55]} size={[4, 0.06, 0.45]} paint="volt" />
        <Block at={[1.1, 1.55, 1.75]} size={[1.8, 0.06, 0.35]} paint="night" />
        <Block at={[1.1, 1.55, 1.1]} size={[1, 0.06, 0.35]} paint="volt" />
        <Block at={[3.2, 1.55, 1.1]} size={[1.1, 0.06, 1]} paint="glow" />
        <g className="idle"><Person at={[3.8, 2.6]} shirt="volt" skin="tan" /></g>
        <g className="idle" style={delay(700)}><Person at={[1.5, 3.7]} shirt="leaf" /></g>
        <g className="blink"><Block at={[2.35, 4.05, 0.9]} size={[0.14, 0.34, 0.46]} paint="night" /></g>
        <g className="bob"><Block at={[3.3, 4.1, 1.3]} size={[0.45, 0.45, 0.45]} paint="gold" /></g>
      </>
    )}

    {/* The cashier at the till, stock behind, a customer paying */}
    {id === "software" && (
      <>
        <Shelf at={[3.4, 0.4]} />
        <g className="idle"><Person at={[2, 1]} shirt="leaf" skin="tan" /></g>
        <Block at={[0.7, 2, 0]} size={[2.9, 1.1, 0.9]} paint="white" />
        <Block at={[0.9, 2.3, 0.9]} size={[1, 0.22, 0.85]} paint="night" />
        <g className="blink"><Block at={[1, 2.52, 1.05]} size={[0.8, 0.05, 0.55]} paint="volt" /></g>
        <g className="sprout"><Block at={[2.9, 2.4, 0.9]} size={[0.3, 0.45, 0.7]} paint="glow" /></g>
        <g className="idle" style={delay(800)}><Person at={[2.3, 3.8]} shirt="gold" bag="volt" /></g>
      </>
    )}

    {/* The owner reads the chart, a helper counts stock */}
    {id === "dashboard" && (
      <>
        {[1.1, 1.8, 2.5, 3.2].map((h, i) => (
          <g key={i} className="bar" style={delay(i * 300)}><Block at={[0.7 + i * 1.1, 1, 0]} size={[0.75, 0.75, h]} paint={i === 3 ? "volt" : "glow"} /></g>
        ))}
        <g className="idle"><Person at={[1, 3.4]} shirt="volt" /></g>
        <Block at={[3.7, 2.9, 0]} size={[0.8, 0.8, 0.8]} paint="gold" />
        <Block at={[3.85, 3.05, 0.8]} size={[0.55, 0.55, 0.5]} paint="leaf" />
        <g className="idle" style={delay(900)}><Person at={[3.4, 4.1]} shirt="leaf" skin="tan" /></g>
      </>
    )}

    {/* Stock, the owner and a customer, all kept up to date by themselves */}
    {id === "automation" && (
      <>
        {[FLOW, FLOW_TWO].map((d) => <path key={d} d={d} fill="none" stroke="#4433ff" strokeWidth="2.5" />)}
        <Shelf at={[3.8, 0.5]} />
        <Block at={[0.9, 2.4, 0]} size={[1.2, 1.2, 1.2]} paint="volt" />
        <g className="idle"><Person at={[0.6, 4.2]} shirt="gold" skin="tan" /></g>
        <g className="idle" style={delay(600)}><Person at={[4.3, 4.3]} shirt="leaf" /></g>
        <g className="blink"><Block at={[5.15, 4.65, 0.9]} size={[0.14, 0.34, 0.46]} paint="night" /></g>
        {[FLOW, FLOW_TWO].map((d, i) => (
          <rect key={d} className="packet" style={{ ...delay(i * 1400), offsetPath: `path("${d}")` }} x="-5" y="-5" width="10" height="10" rx="2" fill={i ? "#00854f" : "#ffc83d"} />
        ))}
      </>
    )}
  </svg>
);
