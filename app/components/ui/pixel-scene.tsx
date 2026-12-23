import React from "react";
import { Block, Person, delay, route } from "./iso";

/*
  A small 3D pixel world, drawn as isometric blocks: a shop and its sales chart on one side,
  crops with a sensor and a drone on the other, and data running to a hub between them.
*/
/** How far a walker travels along the front of the shop, in ground squares. */
const walk = (squares: number, ms: number) => ({ "--tx": `${(squares * 20.8).toFixed(1)}px`, "--ty": `${squares * 12}px`, "--d": `${ms}ms` }) as React.CSSProperties;

const ROUTES = [
  route([2.6, 6], [2.6, 4.9], [4.4, 4.9]),
  route([6, 3], [5, 3], [5, 4.4]),
  route([2.6, 3], [2.6, 4.9], [4.4, 4.9]),
];

export const PixelScene: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="-214 -68 428 340" role="img" aria-label="3D pixel art of a shop with customers, and a crop field, both connected to one software hub" className={className}>
    <g className="drop" style={delay(0)}>
      <Block at={[0, 0, -0.8]} size={[10, 10, 0.8]} paint="ground" />
      <Block at={[5.8, 0.6, 0]} size={[3.7, 5, 0.18]} paint="soil" />
      {ROUTES.map((d) => <path key={d} d={d} fill="none" stroke="#4433ff" strokeWidth="2.5" />)}
    </g>

    {/* Sales chart */}
    <g className="drop" style={delay(150)}>
      {[1.2, 2, 2.9, 2.3].map((h, i) => (
        <g key={i} className="bar" style={delay(i * 300)}>
          <Block at={[0.8 + i * 0.95, 1.2, 0]} size={[0.65, 0.65, h]} paint={i === 2 ? "volt" : "glow"} />
        </g>
      ))}
    </g>

    {/* Crops, back rows first */}
    <g className="drop" style={delay(300)}>
      {[0, 1, 2, 3].flatMap((row) =>
        [0, 1, 2].map((col) => {
          const x = 6.2 + col * 1.15;
          const y = 1 + row * 1.15;
          const ripe = (row + col) % 4 === 3;
          return (
            <g key={`${row}-${col}`} className="sprout" style={delay((row + col) * 260)}>
              <Block at={[x + 0.18, y + 0.18, 0.18]} size={[0.18, 0.18, 0.45]} paint="leaf" />
              <Block at={[x, y, 0.63]} size={[0.55, 0.55, 0.4]} paint={ripe ? "gold" : "leaf"} />
            </g>
          );
        })
      )}
    </g>

    {/* Hub */}
    <g className="drop" style={delay(450)}>
      <Block at={[4.3, 4.3, 0]} size={[1.4, 1.4, 0.5]} paint="white" />
      <Block at={[4.5, 4.5, 0.5]} size={[1, 1, 0.9]} paint="volt" />
      <g className="bob"><Block at={[4.75, 4.75, 1.75]} size={[0.5, 0.5, 0.5]} paint="gold" /></g>
    </g>

    {/* Shop with a striped awning */}
    <g className="drop" style={delay(600)}>
      <Block at={[1, 6, 0]} size={[3, 2.4, 2]} paint="white" />
      <Block at={[1.4, 8.4, 0]} size={[0.8, 0.06, 1.25]} paint="night" />
      <g className="blink" style={delay(400)}><Block at={[2.6, 8.4, 0.6]} size={[1.1, 0.06, 0.7]} paint="glow" /></g>
      {Array.from({ length: 6 }, (_, i) => (
        <Block key={i} at={[1 + i * 0.5, 8.4, 1.45]} size={[0.5, 0.6, 0.18]} paint={i % 2 ? "white" : "volt"} />
      ))}
      <Block at={[0.85, 5.85, 2]} size={[3.3, 2.7, 0.3]} paint="volt" />
      <Block at={[1.6, 6.8, 2.3]} size={[1.6, 0.3, 0.55]} paint="night" />
    </g>

    {/* Parcels by the shop */}
    <g className="drop" style={delay(750)}>
      <Block at={[5, 7.6, 0]} size={[0.8, 0.8, 0.8]} paint="gold" />
      <Block at={[5.95, 7.8, 0]} size={[0.6, 0.6, 0.55]} paint="glow" />
    </g>

    {/* A grower checking the field on a phone */}
    <g className="drop" style={delay(850)}>
      <g className="idle"><Person at={[6.7, 5.75]} shirt="white" skin="tan" /></g>
      <g className="blink"><Block at={[7.62, 6.15, 0.9]} size={[0.14, 0.34, 0.46]} paint="glow" /></g>
    </g>

    {/* Customers: one arriving, one leaving with a bag, one waiting */}
    <g className="drop" style={delay(950)}>
      <g className="idle" style={delay(600)}><Person at={[3.3, 8.75]} shirt="leaf" skin="tan" bag="volt" /></g>
      <g className="walk" style={walk(2.4, 0)}><Person at={[1, 9.35]} shirt="gold" /></g>
      <g className="walk" style={walk(2.6, -4000)}><Person at={[4.6, 9.35]} shirt="volt" skin="tan" bag="gold" /></g>
    </g>

    {/* Field sensor */}
    <g className="drop" style={delay(900)}>
      <Block at={[8.6, 6.4, 0]} size={[0.2, 0.2, 1.7]} paint="white" />
      <Block at={[8.3, 6.1, 1.7]} size={[0.8, 0.8, 0.14]} paint="night" />
      <g className="blink"><Block at={[8.55, 6.35, 1.84]} size={[0.3, 0.3, 0.3]} paint="leaf" /></g>
    </g>

    {/* Data on its way to the hub */}
    {ROUTES.map((d, i) => (
      <rect key={d} className="packet" style={{ ...delay(i * 900), offsetPath: `path("${d}")` }} x="-5" y="-5" width="10" height="10" rx="2" fill={i === 1 ? "#2ee6a0" : "#ffc83d"} />
    ))}

    {/* Drone over the field */}
    <g className="drop" style={delay(1050)}>
      <g className="fly">
        <Block at={[8.3, 1, 3.4]} size={[0.9, 0.9, 0.3]} paint="white" />
        {([[7.95, 0.65], [9.15, 0.65], [7.95, 1.85], [9.15, 1.85]] as const).map(([x, y], i) => (
          <g key={i} className="blink" style={delay(i * 200)}><Block at={[x, y, 3.75]} size={[0.4, 0.4, 0.1]} paint="glow" /></g>
        ))}
        <Block at={[8.6, 1.3, 3.15]} size={[0.3, 0.3, 0.25]} paint="leaf" />
      </g>
    </g>
  </svg>
);
