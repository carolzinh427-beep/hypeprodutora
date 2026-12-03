import { useId } from "react";

type DividerVariant = "wave" | "curve" | "slant";

interface SectionDividerProps {
  from: "#080B14" | "#0D1221";
  to: "#080B14" | "#0D1221";
  variant?: DividerVariant;
  flip?: boolean;
}

const PATHS: Record<
  DividerVariant,
  { fill: string; stroke: string }
> = {
  wave: {
    fill: "M0,34 C240,6 480,58 720,30 C960,2 1200,52 1440,26 L1440,64 L0,64 Z",
    stroke: "M0,34 C240,6 480,58 720,30 C960,2 1200,52 1440,26",
  },
  curve: {
    fill: "M0,48 Q720,-4 1440,48 L1440,64 L0,64 Z",
    stroke: "M0,48 Q720,-4 1440,48",
  },
  slant: {
    fill: "M0,46 C420,42 980,14 1440,12 L1440,64 L0,64 Z",
    stroke: "M0,46 C420,42 980,14 1440,12",
  },
};

/**
 * Divisor orgânico e minimalista entre seções, sem linhas retas rígidas
 * e sem poluição visual — usando exclusivamente a paleta oficial.
 */
export default function SectionDivider({
  from,
  to,
  variant = "wave",
  flip = false,
}: SectionDividerProps) {
  const gradId = useId();
  const { fill, stroke } = PATHS[variant];

  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden leading-none select-none pointer-events-none -my-px"
      style={{ backgroundColor: from }}
    >
      <svg
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        className={`block w-full h-9 sm:h-12 lg:h-14 ${
          flip ? "-scale-x-100" : ""
        }`}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
            <stop offset="28%" stopColor="#8B5CF6" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#38E8C6" stopOpacity="0.55" />
            <stop offset="82%" stopColor="#45E68D" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#38E8C6" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path d={fill} fill={to} />
        <path
          d={stroke}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
