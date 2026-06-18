"use client";

import { motion } from "framer-motion";

const VB_W = 800;
const VB_H = 560;
const HUB = { x: 404, y: 288 };

// Abstract, loosely-geographic placement (not a literal earth / pins).
const CITIES = [
  { key: "houston", labelIndex: 3, x: 168, y: 292 },
  { key: "munich", labelIndex: 2, x: 436, y: 150 },
  { key: "sofia", labelIndex: 0, x: 632, y: 238 },
  { key: "burgas", labelIndex: 1, x: 596, y: 402 },
];

function arcPath(x1: number, y1: number, x2: number, y2: number) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  // bow the control point perpendicular to the segment for an elegant curve
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const bow = len * 0.18;
  return `M ${x1} ${y1} Q ${mx + nx * bow} ${my + ny * bow} ${x2} ${y2}`;
}

export function WorldMap({
  active,
  locations,
}: {
  active: boolean;
  locations: string[];
}) {
  // faint dot field suggesting a global surface
  const dots: { x: number; y: number; o: number }[] = [];
  const cols = 26;
  const rows = 16;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = (c / (cols - 1)) * VB_W;
      const y = (r / (rows - 1)) * VB_H;
      const dToCenter =
        Math.hypot(x - VB_W / 2, y - VB_H / 2) / (VB_W / 2);
      const o = Math.max(0, 0.18 - dToCenter * 0.16);
      if (o > 0.02) dots.push({ x, y, o });
    }
  }

  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      className="h-full w-full overflow-visible"
      role="img"
      aria-label="Orbis global network"
    >
      <defs>
        <radialGradient id="hub-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(140,240,255,0.9)" />
          <stop offset="35%" stopColor="rgba(3,201,227,0.55)" />
          <stop offset="100%" stopColor="rgba(3,201,227,0)" />
        </radialGradient>
        <linearGradient id="line-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(3,201,227,0.05)" />
          <stop offset="50%" stopColor="rgba(3,201,227,0.55)" />
          <stop offset="100%" stopColor="rgba(140,240,255,0.9)" />
        </linearGradient>
      </defs>

      {/* graticule — subtle curved field lines for depth */}
      <g
        stroke="rgba(3,201,227,0.10)"
        strokeWidth="1"
        fill="none"
      >
        {[0.28, 0.5, 0.72].map((f, i) => (
          <ellipse
            key={`h${i}`}
            cx={VB_W / 2}
            cy={VB_H / 2}
            rx={VB_W * 0.46}
            ry={VB_H * 0.46 * f}
          />
        ))}
        {[0.3, 0.55, 0.8].map((f, i) => (
          <ellipse
            key={`v${i}`}
            cx={VB_W / 2}
            cy={VB_H / 2}
            rx={VB_W * 0.46 * f}
            ry={VB_H * 0.46}
          />
        ))}
      </g>

      {/* dot field */}
      <g fill="#03c9e3">
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={1.1} opacity={d.o} />
        ))}
      </g>

      {/* connections */}
      {CITIES.map((city, i) => {
        const d = arcPath(city.x, city.y, HUB.x, HUB.y);
        const id = `conn-${city.key}`;
        return (
          <g key={city.key}>
            {/* base faint line */}
            <path d={d} stroke="rgba(3,201,227,0.16)" strokeWidth="1" fill="none" />
            {/* animated pulsing overlay */}
            <motion.path
              id={id}
              d={d}
              stroke="url(#line-grad)"
              strokeWidth="1.6"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="14 220"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                active
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{
                duration: 1.4,
                delay: 0.6 + i * 0.18,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
            {/* traveling light pulse */}
            <circle r="2.6" fill="#bff2fb">
              <animateMotion dur={`${3 + i * 0.4}s`} repeatCount="indefinite" rotate="auto">
                <mpath href={`#${id}`} />
              </animateMotion>
              <animate
                attributeName="opacity"
                values="0;1;0"
                dur={`${3 + i * 0.4}s`}
                repeatCount="indefinite"
              />
            </circle>
          </g>
        );
      })}

      {/* city nodes */}
      {CITIES.map((city, i) => (
        <motion.g
          key={`node-${city.key}`}
          initial={{ opacity: 0, scale: 0 }}
          animate={active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.9 + i * 0.18,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ transformOrigin: `${city.x}px ${city.y}px` }}
        >
          <circle cx={city.x} cy={city.y} r="11" fill="url(#hub-glow)" opacity="0.6">
            <animate
              attributeName="r"
              values="9;14;9"
              dur="4s"
              repeatCount="indefinite"
              begin={`${i * 0.5}s`}
            />
          </circle>
          <circle cx={city.x} cy={city.y} r="3" fill="#eafcff" />
          <text
            x={city.x}
            y={city.y > 360 ? city.y + 28 : city.y - 18}
            textAnchor="middle"
            className="fill-ink-soft"
            style={{
              fontSize: "15px",
              fontWeight: 600,
              letterSpacing: "0.06em",
            }}
          >
            {locations[city.labelIndex]}
          </text>
        </motion.g>
      ))}

      {/* central Orbis hub */}
      <g>
        <circle cx={HUB.x} cy={HUB.y} r="60" fill="url(#hub-glow)">
          <animate
            attributeName="opacity"
            values="0.45;0.85;0.45"
            dur="5s"
            repeatCount="indefinite"
          />
        </circle>
        {[0, 1].map((i) => (
          <circle
            key={i}
            cx={HUB.x}
            cy={HUB.y}
            r="16"
            fill="none"
            stroke="rgba(3,201,227,0.5)"
            strokeWidth="1"
          >
            <animate
              attributeName="r"
              values="16;46"
              dur="4s"
              begin={`${i * 2}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.7;0"
              dur="4s"
              begin={`${i * 2}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
        <circle cx={HUB.x} cy={HUB.y} r="7" fill="#eafcff" />
        <circle cx={HUB.x} cy={HUB.y} r="13" fill="none" stroke="#bff2fb" strokeWidth="1.5" opacity="0.8" />
      </g>
    </svg>
  );
}
