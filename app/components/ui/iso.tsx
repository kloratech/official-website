import React from "react";

/* Isometric blocks, the building piece of every pixel scene. */
const U = 24;
export const point = (x: number, y: number, z: number) => `${((x - y) * U * 0.866).toFixed(1)},${((x + y) * U * 0.5 - z * U).toFixed(1)}`;

/** Top, left and right shade of each block colour. */
const PAINT = {
  skin: ["#f2c29b", "#dba279", "#bd8560"],
  tan: ["#c98e62", "#ad744c", "#8f5c39"],
  base: ["#dfe2f4", "#c6cae6", "#aeb3d6"],
  ground: ["#232a63", "#181d4b", "#121640"],
  soil: ["#0b5e45", "#084733", "#063a2a"],
  white: ["#ffffff", "#d9dcee", "#b9bdd8"],
  volt: ["#6a5cff", "#4433ff", "#3425d6"],
  glow: ["#c4beff", "#a79eff", "#8a80e6"],
  night: ["#2b3170", "#161a42", "#0d1030"],
  leaf: ["#2ee6a0", "#19b374", "#00854f"],
  gold: ["#ffd873", "#ffc83d", "#d9a21f"],
};

type BlockProps = { at: [number, number, number]; size: [number, number, number]; paint: keyof typeof PAINT };

export const Block: React.FC<BlockProps> = ({ at: [x, y, z], size: [w, d, h], paint }) => {
  const [top, left, right] = PAINT[paint];
  const t = z + h;
  return (
    <>
      <polygon points={[point(x, y + d, t), point(x + w, y + d, t), point(x + w, y + d, z), point(x, y + d, z)].join(" ")} fill={left} />
      <polygon points={[point(x + w, y, t), point(x + w, y + d, t), point(x + w, y + d, z), point(x + w, y, z)].join(" ")} fill={right} />
      <polygon points={[point(x, y, t), point(x + w, y, t), point(x + w, y + d, t), point(x, y + d, t)].join(" ")} fill={top} />
    </>
  );
};

export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
/** A route along the ground, for the data pixels. */
export const route = (...stops: [number, number][]) => "M" + stops.map(([x, y]) => point(x, y, 0.1).replace(",", " ")).join("L");

type PersonProps = { at: [number, number]; shirt: "volt" | "gold" | "leaf" | "glow" | "white"; skin?: "skin" | "tan"; bag?: "gold" | "glow" | "volt" };

/** A customer made of a few blocks: legs, shirt, head and hair, sometimes with a shopping bag. */
export const Person: React.FC<PersonProps> = ({ at: [x, y], shirt, skin = "skin", bag }) => {
  /** One block of a person, measured from their feet and drawn large enough to read. */
  const part = (dx: number, dy: number, dz: number, w: number, d: number, h: number, paint: React.ComponentProps<typeof Block>["paint"]) => (
    <Block at={[x + dx * 1.45, y + dy * 1.45, dz * 1.45]} size={[w * 1.45, d * 1.45, h * 1.45]} paint={paint} />
  );
  return (
    <>
      {part(0.04, 0.1, 0, 0.16, 0.22, 0.38, "glow")}
      {part(0.28, 0.1, 0, 0.16, 0.22, 0.38, "glow")}
      {part(0, 0, 0.38, 0.48, 0.42, 0.55, shirt)}
      {part(0.06, 0.04, 0.93, 0.36, 0.34, 0.34, skin)}
      {part(0.04, 0.02, 1.27, 0.4, 0.38, 0.12, "night")}
      {bag && part(0.52, 0.18, 0.3, 0.24, 0.2, 0.32, bag)}
    </>
  );
};

/** Stock on the shelves: two boards of boxes between two posts. */
export const Shelf: React.FC<{ at: [number, number] }> = ({ at: [x, y] }) => (
  <>
    <Block at={[x, y, 0]} size={[0.14, 0.7, 2.1]} paint="night" />
    {[0.15, 1.15].map((z, row) => (
      <g key={z}>
        <Block at={[x + 0.14, y, z]} size={[1.4, 0.7, 0.12]} paint="night" />
        {[0, 1, 2].map((i) => (
          <Block key={i} at={[x + 0.2 + i * 0.45, y + 0.12, z + 0.12]} size={[0.38, 0.48, (i + row) % 2 ? 0.45 : 0.65]} paint={(["gold", "glow", "leaf"] as const)[(i + row) % 3]} />
        ))}
      </g>
    ))}
    <Block at={[x + 1.54, y, 0]} size={[0.14, 0.7, 2.1]} paint="night" />
  </>
);
