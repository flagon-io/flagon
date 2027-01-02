import type { CSSProperties, ReactNode } from "react";
import { FlagonMark } from "@/brand/flagon-mark";
import {
  Art,
  Box,
  Face,
  Line,
  Node,
  OnFace,
  TextLines,
  artIds,
  corners,
  frame,
  iso,
  pts,
  type P3,
} from "@/components/art/iso";

/**
 * The site's illustrations, composed from the iso kit. Each is a quiet,
 * technical line drawing about one idea, built back to front and framed on its
 * subject. They take color from the --art-* variables, so they follow the
 * theme, and a wrapper class can repaint them in a product's own palette.
 *
 * They also answer the pointer: parts wrapped in <Move> or <Hop> act out the
 * idea while the drawing's host (an element with .art-host, like a card) is
 * hovered or focused. See the .art-move rules in globals.css.
 */

type SceneProps = {
  id?: string;
  className?: string;
  /** Describe the drawing for screen readers; omit when it is decoration. */
  label?: string;
};

/**
 * A part that moves while the drawing's host is hovered: `to` is a CSS
 * transform in drawing units. With `box`, the transform is about the part's
 * own bounds (e.g. scaleY from its bottom, to stretch a line).
 */
function Move({
  to,
  origin,
  box = false,
  delay = 0,
  children,
}: {
  to: string;
  origin?: string;
  box?: boolean;
  delay?: number;
  children: ReactNode;
}) {
  return (
    <g
      className={box ? "art-move art-move-box" : "art-move"}
      style={{ "--to": to, transformOrigin: origin, transitionDelay: `${delay}ms` } as CSSProperties}
    >
      {children}
    </g>
  );
}

/** A part that hops once when the drawing's host is hovered, after `delay` ms. */
function Hop({ delay = 0, children }: { delay?: number; children: ReactNode }) {
  return (
    <g className="art-hop" style={{ "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </g>
  );
}

/**
 * How much to stretch a line from `a` up to `b` (scaleY about its bottom) so
 * its top end follows a part lifted by `d`.
 */
function stretch(a: P3, b: P3, d: number): number {
  const h = Math.abs(iso(a)[1] - iso(b)[1]);
  return (h + d) / h;
}

/** Screen offset for `d` drawing units along space's +x or +y axis. */
const along = (axis: "x" | "y", d: number) =>
  `translate(${Math.round((axis === "x" ? 1 : -1) * d * Math.cos(Math.PI / 6) * 100) / 100}px, ${d / 2}px)`;

/** Long construction lines along both axes through a point, faded by <Art>. */
function axes(at: P3, reach = 520) {
  const [x, y, z] = at;
  return (
    <>
      <Line ps={[[x - reach, y, z], [x + reach, y, z]]} ink="faint" dots />
      <Line ps={[[x, y - reach, z], [x, y + reach, z]]} ink="faint" dots />
    </>
  );
}

/** A flat callout: a marker on a point, a short leader, and a mono label. */
function Callout({
  p,
  text,
  dx = 28,
  dy = -18,
  ink = "accent",
}: {
  p: P3;
  text: string;
  dx?: number;
  dy?: number;
  ink?: "accent" | "ink";
}) {
  const [x, y] = iso(p);
  const color = ink === "accent" ? "var(--art-accent)" : "var(--art-ink)";
  const anchor = dx < 0 ? "end" : "start";
  return (
    <g>
      <polyline
        points={`${x},${y} ${x + dx * 0.6},${y + dy} ${x + dx},${y + dy}`}
        fill="none"
        stroke={color}
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
      />
      <Node p={p} ink={ink} />
      <text
        x={x + dx + (dx < 0 ? -4 : 4)}
        y={y + dy}
        dominantBaseline="middle"
        textAnchor={anchor}
        fontFamily="var(--font-mono)"
        fontSize={11}
        fontWeight={600}
        letterSpacing="0.06em"
        fill={color}
      >
        {text}
      </text>
    </g>
  );
}

const PAGE_CORNERS = ["t00", "t10", "t11", "t01"] as const;
const below = (k: (typeof PAGE_CORNERS)[number]) => k.replace("t", "b") as "b00";

/** The handbook: a stack of pages, the top one lifted and written on. */
export function HandbookArt({ id = "art-handbook", className, label }: SceneProps) {
  const W = 150;
  const D = 104;
  const x0 = -60;
  const y0 = -50;
  const lift = 64;
  const topAt: P3 = [x0 - 20, y0, lift];
  const top = corners(topAt, [W, D, 3]);
  const under = corners([x0 - 16, y0, 36], [W, D, 3]);
  const noteAt: P3 = [x0 + 120, y0 - 92, 96];
  const note = corners(noteAt, [62, 42, 2]);
  // On hover the top page lifts further off the stack, its note with it.
  const raise = 16;
  return (
    <Art
      id={id}
      viewBox={frame([corners([x0 - 16, y0, 0], [W + 16, D, 0]).b01, top.t00, top.t01, note.t10, note.t00, [x0 + W, y0 + D, 0]])}
      className={className}
      label={label}
      guides={
        <>
          {axes([x0 + W, y0 + D, 0])}
          {axes(top.t00)}
        </>
      }
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <Box key={i} at={[x0 - i * 4, y0, i * 9]} size={[W, D, 3]} ink="line" />
      ))}
      {PAGE_CORNERS.map((k) => (
        <Move key={k} to={`scaleY(${stretch(under[k], top[below(k)], raise)})`} origin="bottom" box>
          <Line ps={[under[k], top[below(k)]]} ink="line" dots />
        </Move>
      ))}
      <Move to={`translateY(-${raise}px)`}>
        <Box at={topAt} size={[W, D, 3]} nodes />
        <OnFace face="top" origin={[topAt[0] + 14, topAt[1] + 12, lift + 3]}>
          <g style={{ color: "var(--art-ink)" }}>
            <FlagonMark variant="mono" size={30} lid={false} lever={false} />
          </g>
          <TextLines x={40} y={6} width={84} lines={3} />
          <TextLines x={0} y={44} width={124} lines={5} heading={false} />
        </OnFace>
        {/* A note pinned off to the side, tied back to the page. */}
        <Line ps={[top.t10, note.b01]} ink="line" dashed />
        <Move to="translate(4px, -6px)" delay={80}>
          <Box at={noteAt} size={[62, 42, 2]} ink="line" />
          <OnFace face="top" origin={[noteAt[0] + 8, noteAt[1] + 8, noteAt[2] + 2]}>
            <TextLines width={44} lines={2} gap={6} />
          </OnFace>
          <Node p={note.t01} ink="accent" />
        </Move>
      </Move>
    </Art>
  );
}

/** Built in the open: a box with its lid lifted and its contents rising out. */
export function OpenArt({ id = "art-open", className, label }: SceneProps) {
  const ids = artIds(id);
  const at: P3 = [-60, -45, 0];
  const size: P3 = [120, 90, 54];
  const box = corners(at, size);
  const lidAt: P3 = [at[0] + 34, at[1] - 34, 150];
  const lid = corners(lidAt, [120, 90, 4]);
  // On hover the lid rises higher and what's inside floats up after it.
  const raise = 18;
  const cubes: { at: P3; s: number; accent?: boolean }[] = [
    { at: [-20, -10, 74], s: 18 },
    { at: [18, -30, 104], s: 14, accent: true },
    { at: [-38, 14, 96], s: 11 },
  ];
  return (
    <Art
      id={id}
      viewBox={frame([box.b01, box.b11, box.b10, lid.t00, lid.t10, lid.t01])}
      className={className}
      label={label}
      guides={axes(box.b11)}
    >
      {/* The box, open at the top: back walls and floor, then the front walls. */}
      <Face ps={[box.b00, box.b10, box.t10, box.t00]} tone="right" ink="line" />
      <Face ps={[box.b00, box.b01, box.t01, box.t00]} tone="left" ink="line" />
      <Face ps={[box.b00, box.b10, box.b11, box.b01]} tone="top" ink="line" />
      <Face ps={[box.b01, box.b11, box.t11, box.t01]} tone="left" hatch={ids.hatch} />
      <Face ps={[box.b10, box.b11, box.t11, box.t10]} tone="right" />
      <Line ps={[box.t00, box.t10, box.t11, box.t01, box.t00]} ink="ink" />
      {cubes.map((c, i) => (
        <Move key={i} to={`translateY(-${10 + i * 5}px)`} delay={60 + i * 50}>
          <Box
            at={c.at}
            size={[c.s, c.s, c.s]}
            top={c.accent ? "accent" : "top"}
            ink={c.accent ? "accent" : "ink"}
          />
        </Move>
      ))}
      {PAGE_CORNERS.map((k) => (
        <Move key={k} to={`scaleY(${stretch(box[k], lid[below(k)], raise)})`} origin="bottom" box>
          <Line ps={[box[k], lid[below(k)]]} ink="line" dots />
        </Move>
      ))}
      <Move to={`translateY(-${raise}px)`}>
        <Box at={lidAt} size={[120, 90, 4]} nodes />
        <OnFace face="top" origin={[lidAt[0] + 30, lidAt[1] + 26, lidAt[2] + 4]}>
          <text
            y={30}
            fontFamily="var(--font-mono)"
            fontSize={30}
            fontWeight={600}
            fill="var(--art-ink)"
          >
            {"</>"}
          </text>
        </OnFace>
      </Move>
    </Art>
  );
}

/** Priced close to cost: what it costs, and the thin slice we add on top. */
export function PricingArt({ id = "art-pricing", className, label }: SceneProps) {
  const ids = artIds(id);
  const S = 60;
  const H = 110;
  const slab = 22;
  const a: P3 = [-140, -10, 0];
  const b: P3 = [10, -10, 0];
  const cost = corners(a, [S, S, H]);
  const priced = corners(b, [S, S, H + slab]);
  return (
    <Art
      id={id}
      viewBox={frame([cost.b01, cost.t00, priced.t10, priced.b11, priced.t00])}
      className={className}
      label={label}
      guides={
        <>
          {axes(priced.b11)}
          {/* The cost line, carried across both columns. */}
          <Line ps={[[-520, a[1], H], [520, a[1], H]]} ink="faint" dots />
        </>
      }
    >
      <Face
        ps={[[-190, -70, 0], [110, -70, 0], [110, 90, 0], [-190, 90, 0]]}
        tone="none"
        ink="faint"
        dashed
      />
      <Box at={a} size={[S, S, H]} hatch="right" hatchId={ids.hatch} nodes />
      <Box at={b} size={[S, S, H]} hatch="right" hatchId={ids.hatch} />
      <Callout p={cost.t11} text="COST" dx={-30} dy={18} ink="ink" />
      {/* On hover the markup hops up off the cost, so you can see it's a
          separate, stated slice. */}
      <Move to="translateY(-12px)">
        <Box at={[b[0], b[1], H]} size={[S, S, slab]} top="accent" ink="accent" nodes />
        <Callout p={priced.t10} text="+20%" dx={30} dy={-16} />
      </Move>
    </Art>
  );
}

/** Small teams: clusters of people around one shared core. */
export function TeamsArt({ id = "art-teams", className, label }: SceneProps) {
  const C = 22;
  const gap = 5;
  const clusters: P3[] = [
    [-170, -40, 0],
    [40, -160, 0],
    [60, 60, 0],
  ];
  const core: P3 = [-26, -26, 0];
  const corePt: P3 = [0, 0, 0];
  const span = 2 * C + gap;
  return (
    <Art
      id={id}
      viewBox={frame([[-170, -40 + span, 0], [40 + span, -160, 0], [60 + span, 60 + span, 0], [40, -160, 40], [-26, -26, 60]])}
      className={className}
      label={label}
      guides={axes(corePt)}
    >
      {/* Paths from each team to the core, along the grid like traces. */}
      {clusters.map((c, i) => {
        const from: P3 = [c[0] + C, c[1] + C, 0];
        const mid: P3 = [from[0], 0, 0];
        return (
          <g key={i}>
            <Line ps={[from, mid, corePt]} ink="line" dashed />
            <Node p={mid} size={3.5} ink="line" />
          </g>
        );
      })}
      {/* On hover the core lifts, then each team in turn. */}
      <Move to="translateY(-10px)">
        <Box at={core} size={[52, 52, 46]} top="accent" ink="accent" nodes />
        <OnFace face="top" origin={[core[0] + 10, core[1] + 8, 46]}>
          <g style={{ color: "var(--art-accent)" }}>
            <FlagonMark variant="mono" size={34} lid={false} lever={false} />
          </g>
        </OnFace>
      </Move>
      {clusters.map((c, i) => (
        <Move key={i} to="translateY(-7px)" delay={90 + i * 70}>
          <Box at={c} size={[C, C, C]} />
          <Box at={[c[0] + C + gap, c[1], 0]} size={[C, C, C * 1.4]} />
          <Box at={[c[0], c[1] + C + gap, 0]} size={[C, C, C * 0.8]} />
          <Box at={[c[0] + C + gap, c[1] + C + gap, 0]} size={[C, C, C * 1.15]} nodes />
        </Move>
      ))}
    </Art>
  );
}
/** Crafted: one box, measured carefully. */
export function CraftArt({ id = "art-craft", className, label }: SceneProps) {
  const ids = artIds(id);
  const at: P3 = [-60, -45, 0];
  const size: P3 = [120, 90, 66];
  const c = corners(at, size);
  const o = 20;
  // Extension lines run long enough for the dimensions to slide out along
  // them on hover.
  const ext = o + 16;
  const out = 11;
  return (
    <Art
      id={id}
      viewBox={frame([c.b01, c.b10, c.t00, [c.b01[0], c.b01[1] + o, 0], [c.b10[0] + o, c.b10[1], 0]])}
      className={className}
      label={label}
      guides={axes(c.b11)}
    >
      <Box at={at} size={size} hatch="left" hatchId={ids.hatch} nodes />
      {/* Dimension lines along each visible edge, offset outward. */}
      <Line ps={[c.b01, [c.b01[0], c.b01[1] + ext, 0]]} ink="line" />
      <Line ps={[c.b11, [c.b11[0], c.b11[1] + ext, 0]]} ink="line" />
      <Line ps={[c.b11, [c.b11[0] + ext, c.b11[1], 0]]} ink="line" />
      <Line ps={[c.b10, [c.b10[0] + ext, c.b10[1], 0]]} ink="line" />
      <Line ps={[c.t10, [c.t10[0] + ext, c.t10[1], c.t10[2]]]} ink="line" />
      <Move to={along("y", out)}>
        <Line ps={[[c.b01[0], c.b01[1] + o, 0], [c.b11[0], c.b11[1] + o, 0]]} ink="accent" />
        <Callout p={[c.b01[0] + 60, c.b01[1] + o, 0]} text="120.00" dx={-26} dy={20} />
      </Move>
      <Move to={along("x", out)} delay={70}>
        <Line ps={[[c.b11[0] + o, c.b11[1], 0], [c.b10[0] + o, c.b10[1], 0]]} ink="accent" />
        <Callout p={[c.b11[0] + o, c.b11[1] - 45, 0]} text="90.00" dx={30} dy={18} />
      </Move>
      <Move to={along("x", out)} delay={140}>
        <Line ps={[[c.b10[0] + o, c.b10[1], 0], [c.t10[0] + o, c.t10[1], c.t10[2]]]} ink="accent" />
        <Callout p={[c.b10[0] + o, c.b10[1], 33]} text="66.00" dx={30} dy={-10} />
      </Move>
    </Art>
  );
}

/** Its own thing: products standing side by side, each with its own face. */
export function PanelsArt({ id = "art-panels", className, label }: SceneProps) {
  const W = 124;
  const H = 160;
  const step = 70;
  const ys = [-3 * step, -2 * step, -step, 0];
  const x = -W / 2;
  return (
    <Art
      id={id}
      viewBox={frame([[x, 3, 0], [x + W, 3, 0], [x + W, ys[0], H], [x, ys[0], H], [x, 3, H]])}
      className={className}
      label={label}
      guides={axes([x + W, 3, 0])}
    >
      {ys.map((y, i) => {
        const placeholder = i < 2;
        const at: P3 = [x, y, 0];
        return (
          <Move key={i} to={`translateY(-${placeholder ? 4 : 6 + (i - 1) * 4}px)`} delay={(3 - i) * 60}>
            <Box at={at} size={[W, 3, H]} dashed={placeholder} ink={placeholder ? "line" : "ink"} />
            {placeholder ? (
              <OnFace face="left" origin={[x + 36, y + 3, H - 40]}>
                <text y={34} fontFamily="var(--font-mono)" fontSize={40} fill="var(--art-line)">
                  ?
                </text>
              </OnFace>
            ) : (
              <OnFace face="left" origin={[x + 18, y + 3, H - 18]}>
                {i === 3 ? (
                  <g fill="var(--art-ink)">
                    <rect x={10} y={22} width={10} height={40} rx={5} opacity={0.35} />
                    <rect x={26} y={15} width={11} height={47} rx={5.5} opacity={0.65} />
                    <rect x={43} y={8} width={12} height={54} rx={6} />
                  </g>
                ) : (
                  <g>
                    <circle cx={34} cy={34} r={24} fill="none" stroke="var(--art-ink)" strokeWidth={1} />
                    <circle cx={34} cy={34} r={9} fill="var(--art-ink)" />
                  </g>
                )}
                <TextLines y={80} width={66} lines={2} gap={7} />
              </OnFace>
            )}
            <Node p={[x + W, y + 3, H]} ink={placeholder ? "line" : "ink"} />
          </Move>
        );
      })}
    </Art>
  );
}

/** The long game: steps that keep climbing, and a dotted line past the last. */
export function StairsArt({ id = "art-stairs", className, label }: SceneProps) {
  const ids = artIds(id);
  const n = 6;
  const S = 30;
  const rise = 20;
  const D = 64;
  const x0 = -D / 2;
  const y0 = 80;
  // Step i sits further back (smaller y) and taller; draw back to front.
  const step = (i: number) => ({ at: [x0, y0 - (i + 1) * S, 0] as P3, h: (i + 1) * rise });
  const last = step(n - 1);
  const lastTop: P3 = [x0 + D, last.at[1], last.h];
  return (
    <Art
      id={id}
      viewBox={frame([[x0, y0, 0], [x0 + D, y0, 0], [x0 + D, last.at[1], 0], [x0, last.at[1], last.h], [x0 + D, last.at[1] - 2 * S, last.h + 2 * rise]])}
      className={className}
      label={label}
      guides={axes([x0 + D, y0, 0])}
    >
      {Array.from({ length: n }, (_, k) => n - 1 - k).map((i) => {
        const s = step(i);
        const isLast = i === n - 1;
        return (
          <Hop key={i} delay={i * 70}>
            <Box
              at={s.at}
              size={[D, S, s.h]}
              hatch="right"
              hatchId={ids.hatch}
              top={isLast ? "accent" : "top"}
              ink={isLast ? "accent" : "ink"}
            />
          </Hop>
        );
      })}
      {/* Where it goes next; on hover a wave climbs the steps to it. */}
      <Hop delay={(n - 1) * 70}>
        <Line
          ps={[
            lastTop,
            [x0 + D, last.at[1] - S, last.h + rise],
            [x0 + D, last.at[1] - 2 * S, last.h + 2 * rise],
          ]}
          ink="accent"
          dots
        />
        <Node p={[x0 + D, last.at[1] - 2 * S, last.h + 2 * rise]} ink="accent" />
        <OnFace face="top" origin={[x0 + 18, last.at[1] + 4, last.h]}>
          <g style={{ color: "var(--art-accent)" }}>
            <FlagonMark variant="mono" size={22} lid={false} lever={false} />
          </g>
        </OnFace>
      </Hop>
    </Art>
  );
}

/**
 * A note highway, for a rhythm game: five lanes running back into the
 * distance, a strike line near the front, and gems riding toward it. On hover
 * the gems slide down to the line. Lane colors come from --art-lane-1 to
 * --art-lane-5 when the product's palette sets them, and fall back to the
 * accent otherwise.
 */
export function HighwayArt({ id = "art-highway", className, label }: SceneProps) {
  const ids = artIds(id);
  const lanes = 5;
  const L = 22; // lane width, along x
  const W = lanes * L;
  const D = 280; // highway length, along y (larger y is nearer)
  const T = 10; // board thickness
  const x0 = -W / 2;
  const y0 = -D / 2;
  const yStrike = y0 + D - 30;
  const lane = (i: number) => x0 + i * L + L / 2;
  const color = (i: number) => `var(--art-lane-${i + 1}, var(--art-accent))`;
  const fill = (i: number) => `var(--art-lane-${i + 1}, var(--art-accent-fill))`;
  // Gems, back to front: [lane, distance ahead of the strike line].
  const gems: [number, number][] = [
    [3, 210],
    [1, 182],
    [4, 150],
    [2, 120],
    [0, 92],
    [2, 64],
    [3, 64],
    [1, 36],
  ];
  const hop = 28;
  return (
    <Art
      id={id}
      viewBox={frame([[x0, y0, 0], [x0 + W, y0, 0], [x0 + W, y0 + D, 0], [x0, y0 + D, 0], [x0, y0, T + 8]])}
      className={className}
      label={label}
      guides={axes([x0 + W, y0 + D, 0])}
    >
      <Box at={[x0, y0, 0]} size={[W, D, T]} hatch="left" hatchId={ids.hatch} />
      {/* Lane dividers, and the beat lines across them. */}
      {Array.from({ length: lanes - 1 }, (_, i) => (
        <Line key={`l${i}`} ps={[[x0 + (i + 1) * L, y0, T], [x0 + (i + 1) * L, y0 + D, T]]} ink="faint" />
      ))}
      {Array.from({ length: 8 }, (_, i) => {
        const y = yStrike - (i + 1) * 30;
        return y > y0 ? <Line key={`b${i}`} ps={[[x0, y, T], [x0 + W, y, T]]} ink="faint" dots /> : null;
      })}
      {/* The strike line, with a fret ring in each lane. */}
      <Line ps={[[x0, yStrike, T], [x0 + W, yStrike, T]]} ink="ink" width={1.5} />
      {Array.from({ length: lanes }, (_, i) => {
        const c = corners([lane(i) - 7, yStrike - 7, T], [14, 14, 0]);
        return (
          <polygon
            key={`f${i}`}
            points={pts([c.t00, c.t10, c.t11, c.t01])}
            fill="var(--art-node)"
            stroke={color(i)}
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
      {gems.map(([i, ahead], k) => {
        const c = corners([lane(i) - 6, yStrike - ahead - 6, T], [12, 12, 5]);
        return (
          <Move key={k} to={along("y", hop)} delay={k * 30}>
            <g stroke={color(i)} strokeWidth={1} strokeLinejoin="round">
              <polygon points={pts([c.b01, c.b11, c.t11, c.t01])} fill="var(--art-left)" vectorEffect="non-scaling-stroke" />
              <polygon points={pts([c.b10, c.b11, c.t11, c.t10])} fill="var(--art-right)" vectorEffect="non-scaling-stroke" />
              <polygon points={pts([c.t00, c.t10, c.t11, c.t01])} fill={fill(i)} vectorEffect="non-scaling-stroke" />
            </g>
          </Move>
        );
      })}
      <Callout p={[x0 + W, yStrike, T]} text="on the beat" dx={30} dy={14} />
    </Art>
  );
}

/**
 * A door in the air, for a game about leaving the house: a small home on its
 * lot, and a portal standing open on the lawn with a ringed planet on the
 * other side. Stepping stones lead from the front door to it. On hover the
 * planet comes closer and the drops around the rim jump.
 */
export function PortalArt({ id = "art-portal", className, label }: SceneProps) {
  const ids = artIds(id);
  const W = 250; // the lot, along x
  const D = 170; // and along y
  const T = 10;
  const x0 = -W / 2;
  const y0 = -D / 2;
  // The house, at the back left of the lot, with its ridge along x.
  const [hx, hy, hw, hd, hh, rise, eave] = [x0 + 18, y0 + 18, 92, 66, 46, 37, 6];
  const front = hy + hd;
  const ridge = hy + hd / 2;
  const top = T + hh;
  const peak = top + rise;
  // The portal stands upright, facing the same way as the house.
  const [px, py, pz, rx, rz] = [x0 + 182, y0 + 92, T + 70, 44, 62];
  const at = (a: number, k: number): P3 => [px + Math.cos(a) * rx * k, py, pz + Math.sin(a) * rz * k];
  const ring = (k: number, wobble = 0) =>
    Array.from({ length: 72 }, (_, i) => {
      const a = (i / 72) * Math.PI * 2;
      return at(a, k + wobble * (Math.sin(a * 5 + 0.6) * 0.6 + Math.sin(a * 8 + 2) * 0.4));
    });
  const drops: [number, number, number][] = [
    [2.3, 1.24, 5],
    [2.05, 1.32, 3],
    [0.7, 1.26, 4],
    [-0.35, 1.24, 3],
  ];
  const stars: [number, number][] = [[1.2, 0.72], [2.2, 0.66], [3.5, 0.7], [5.4, 0.68], [4.5, 0.76]];
  const [cx, cy] = iso([px, py, pz]);
  return (
    <Art
      id={id}
      viewBox={frame([[x0, y0, 0], [x0 + W, y0, 0], [x0 + W, y0 + D, 0], [x0, y0 + D, 0], [px, py, pz + rz * 1.3]])}
      className={className}
      label={label}
      guides={axes([x0 + W, y0 + D, 0])}
    >
      <clipPath id={`${id}-door`}>
        <polygon points={pts(ring(0.9, 0.02))} />
      </clipPath>
      <Box at={[x0, y0, 0]} size={[W, D, T]} hatch="left" hatchId={ids.hatch} />

      {/* The house: walls, the gable end, and the slope of roof we can see. */}
      <Box at={[hx, hy, T]} size={[hw, hd, hh]} hatch="right" hatchId={ids.hatch} />
      <Face ps={[[hx + hw, hy, top], [hx + hw, front, top], [hx + hw, ridge, peak]]} tone="right" hatch={ids.hatch} />
      <Face
        ps={[
          [hx - eave, front + eave, top - 5],
          [hx + hw + eave, front + eave, top - 5],
          [hx + hw + eave, ridge, peak],
          [hx - eave, ridge, peak],
        ]}
      />
      <Face ps={[[hx + 56, front, T], [hx + 74, front, T], [hx + 74, front, T + 32], [hx + 56, front, T + 32]]} tone="right" />
      {/* Somebody is home: the lights are on. */}
      <Face ps={[[hx + 14, front, T + 14], [hx + 38, front, T + 14], [hx + 38, front, T + 31], [hx + 14, front, T + 31]]} tone="accent" ink="accent" />
      <Line ps={[[hx + 26, front, T + 14], [hx + 26, front, T + 31]]} ink="accent" />

      {/* Stepping stones, from the front door around to the portal. */}
      {[
        [hx + 58, front + 14],
        [hx + 72, front + 32],
        [hx + 96, front + 42],
        [hx + 122, front + 40],
        [hx + 148, front + 28],
      ].map(([x, y]) => (
        <Face key={x} ps={[[x, y, T], [x + 14, y, T], [x + 14, y + 10, T], [x, y + 10, T]]} ink="line" />
      ))}

      {/* The portal: its rim, and what's behind it. */}
      <polygon
        points={pts(ring(1.06, 0.05))}
        fill="var(--art-accent)"
        stroke="var(--art-node)"
        strokeWidth={2}
        vectorEffect="non-scaling-stroke"
      />
      <polygon points={pts(ring(0.9, 0.02))} fill="var(--art-node)" />
      <g clipPath={`url(#${id}-door)`}>
        {stars.map(([a, k]) => {
          const [x, y] = iso(at(a, k));
          return <circle key={a} cx={x} cy={y} r={1.3} fill="var(--art-ink)" />;
        })}
        <Move to="scale(1.35)" origin={`${cx}px ${cy}px`}>
          <g transform={`translate(${cx} ${cy}) rotate(-18)`} strokeWidth={1.25}>
            <ellipse rx={27} ry={7} fill="none" stroke="var(--art-accent-2)" vectorEffect="non-scaling-stroke" />
            <circle r={15} fill="var(--art-accent-2-fill)" stroke="var(--art-accent-2)" vectorEffect="non-scaling-stroke" />
            {/* The near half of the ring passes in front. */}
            <path d="M-27 0A27 7 0 0 0 27 0" fill="none" stroke="var(--art-accent-2)" vectorEffect="non-scaling-stroke" />
          </g>
        </Move>
      </g>
      {drops.map(([a, k, size], i) => {
        const [x, y] = iso(at(a, k));
        return (
          <Hop key={a} delay={i * 70}>
            <circle cx={x} cy={y} r={size} fill="var(--art-accent)" />
          </Hop>
        );
      })}
    </Art>
  );
}

/**
 * Messages from different workspaces, for a chat app that holds all of them:
 * speech bubbles standing one behind another on a single base. The nearest
 * one is waiting for a yes. On hover they hop, back to front.
 */
export function MessagesArt({ id = "art-messages", className, label }: SceneProps) {
  const ids = artIds(id);
  const W = 190;
  const D = 200;
  const T = 10;
  const x0 = -W / 2;
  const y0 = -D / 2;
  const depth = 12; // how thick a bubble is, along y
  // Back to front: [x, y, width, height, how far it floats above the base].
  const bubbles: [number, number, number, number, number][] = [
    [x0 + 64, y0 + 24, 104, 62, 74],
    [x0 + 14, y0 + 84, 112, 54, 46],
    [x0 + 58, y0 + 148, 118, 66, 24],
  ];
  return (
    <Art
      id={id}
      viewBox={frame([[x0, y0, 0], [x0 + W, y0, 0], [x0 + W, y0 + D, 0], [x0, y0 + D, 0], [x0 + 64, y0 + 24, 160], [x0 + 168, y0 + 24, 160]])}
      className={className}
      label={label}
      guides={axes([x0 + W, y0 + D, 0])}
    >
      <Box at={[x0, y0, 0]} size={[W, D, T]} hatch="left" hatchId={ids.hatch} />
      {bubbles.map(([x, y, w, h, up], i) => {
        const last = i === bubbles.length - 1;
        const ink = last ? "accent" : "ink";
        const front = y + depth;
        const z = T + up;
        const top = z + h;
        return (
          <g key={y}>
            {/* Where it stands on the base. */}
            <Face ps={[[x, y, T], [x + w, y, T], [x + w, front, T], [x, front, T]]} tone="none" ink="line" dashed />
            <Hop delay={i * 90}>
              {/* The tail's side, then the slab, then its face with the tail. */}
              <Face ps={[[x + 16, front, z - 16], [x + 34, front, z], [x + 34, y, z], [x + 16, y, z - 16]]} tone="right" ink={ink} />
              <Face ps={[[x + w, y, z], [x + w, front, z], [x + w, front, top], [x + w, y, top]]} tone="right" ink={ink} hatch={ids.hatch} />
              <Face ps={[[x, y, top], [x + w, y, top], [x + w, front, top], [x, front, top]]} ink={ink} />
              <Face
                ps={[
                  [x, front, top],
                  [x + w, front, top],
                  [x + w, front, z],
                  [x + 34, front, z],
                  [x + 16, front, z - 16],
                  [x + 16, front, z],
                  [x, front, z],
                ]}
                tone="left"
                ink={ink}
              />
              <OnFace face="left" origin={[x + 12, front, top - 13]}>
                <TextLines width={w - 28} lines={last ? 2 : 3} gap={9} />
              </OnFace>
              {/* The one that needs you: yes, or not now. */}
              {last && (
                <>
                  <Face ps={[[x + 12, front, z + 24], [x + 52, front, z + 24], [x + 52, front, z + 9], [x + 12, front, z + 9]]} tone="accent" ink="accent" />
                  <Line ps={[[x + 26, front, z + 17], [x + 30, front, z + 13], [x + 38, front, z + 20]]} ink="accent" width={1.5} />
                  <Face ps={[[x + 60, front, z + 24], [x + 100, front, z + 24], [x + 100, front, z + 9], [x + 60, front, z + 9]]} tone="none" ink="line" />
                </>
              )}
            </Hop>
          </g>
        );
      })}
    </Art>
  );
}

/**
 * A shelf of movies on a server at home: cases standing in a row on top of a
 * small machine with its drive bays showing. On hover the one picked for
 * tonight slides up out of the row.
 */
export function ShelfArt({ id = "art-shelf", className, label }: SceneProps) {
  const ids = artIds(id);
  const W = 230;
  const D = 110;
  const H = 54; // the server
  const x0 = -W / 2;
  const y0 = -D / 2;
  const front = y0 + D;
  const deep = 74; // a case, along y
  const cy = y0 + 18;
  const cf = cy + deep;
  // Cases, left to right: [thickness, height]. The picked one is thicker.
  const cases: [number, number][] = [
    [14, 92], [14, 92], [20, 100], [14, 88], [14, 92], [26, 100], [14, 92], [18, 96], [14, 88], [14, 92],
  ];
  const picked = 5;
  const xs = cases.map((_, i) => x0 + 20 + cases.slice(0, i).reduce((sum, [t]) => sum + t + 3, 0));
  return (
    <Art
      id={id}
      viewBox={frame([[x0, y0, 0], [x0 + W, y0, 0], [x0 + W, front, 0], [x0, front, 0], [x0 + 20, cy, H + 104], [xs[picked], cy, H + 130]])}
      className={className}
      label={label}
      guides={axes([x0 + W, front, 0])}
    >
      <Box at={[x0, y0, 0]} size={[W, D, H]} hatch="right" hatchId={ids.hatch} />
      {/* Drive bays along the front, one of them busy. */}
      {[0, 1, 2, 3].map((i) => {
        const x = x0 + 14 + i * 44;
        return (
          <g key={i}>
            <Face ps={[[x, front, 42], [x + 36, front, 42], [x + 36, front, 12], [x, front, 12]]} tone="right" ink="line" />
            <Line ps={[[x + 6, front, 19], [x + 22, front, 19]]} ink={i === 1 ? "accent" : "line"} />
          </g>
        );
      })}
      <Node p={[x0 + W - 20, front, 27]} ink="accent" />
      {cases.map(([t, h], i) => {
        const x = xs[i];
        const on = i === picked;
        const up = on ? 22 : 0;
        const z = H + up;
        const one = (
          <>
            <Box at={[x, cy, z]} size={[t, deep, h]} ink={on ? "accent" : "ink"} top={on ? "accent" : "top"} />
            {/* The title on its spine. */}
            <Line ps={[[x + t / 2, cf, z + h - 12], [x + t / 2, cf, z + h - (i % 2 ? 46 : 58)]]} ink={on ? "accent" : "line"} width={on ? 2 : 1} />
            {on && (
              <Face ps={[[x + 8, cf, z + 28], [x + 8, cf, z + 12], [x + 20, cf, z + 20]]} tone="accent" ink="accent" />
            )}
          </>
        );
        return on ? (
          <Move key={x} to="translateY(-20px)">
            {one}
          </Move>
        ) : (
          <g key={x}>{one}</g>
        );
      })}
    </Art>
  );
}

export const SCENES = {
  messages: MessagesArt,
  shelf: ShelfArt,
  portal: PortalArt,
  highway: HighwayArt,
  handbook: HandbookArt,
  open: OpenArt,
  pricing: PricingArt,
  teams: TeamsArt,
  craft: CraftArt,
  panels: PanelsArt,
  stairs: StairsArt,
} as const;

export type SceneName = keyof typeof SCENES;
