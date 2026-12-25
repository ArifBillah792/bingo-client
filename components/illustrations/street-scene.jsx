import { BinShape } from "@/components/illustrations/bin";
import { TruckShape } from "@/components/illustrations/truck";

// Original BinGo artwork: a Dhaka street. All buildings stand on the line y = 296.
const GROUND = 296;

// The first and last building of each list are outside the picture. They fill the edges when the scene moves.
const farBuildings = [
  [-110, 104, 180],
  [0, 120, 150], [130, 90, 205], [232, 130, 130], [380, 100, 190], [500, 120, 235], [636, 90, 165],
  [742, 130, 215], [890, 100, 145], [1006, 120, 225], [1140, 90, 170], [1244, 110, 205], [1366, 90, 140],
  [1462, 100, 190],
];

// x, width, height, wall color, window color
const nearBuildings = [
  [-124, 116, 134, "#FFFFFF", "#15803D"],
  [40, 130, 158, "#F7F9F2", "#15803D"],
  [196, 104, 112, "#15803D", "#FFC93C"],
  [326, 124, 184, "#FFFFFF", "#14251C"],
  [478, 110, 126, "#F7F9F2", "#15803D"],
  [830, 120, 170, "#FFFFFF", "#15803D"],
  [976, 100, 120, "#15803D", "#FFC93C"],
  [1102, 134, 192, "#F7F9F2", "#14251C"],
  [1262, 120, 138, "#FFFFFF", "#15803D"],
  [1446, 116, 160, "#F7F9F2", "#15803D"],
];

function Building({ x, width, height, wall, glass }) {
  const top = GROUND - height;
  const columns = Math.floor((width - 16) / 28);
  const rows = Math.floor((height - 44) / 32);
  const left = x + (width - columns * 28 + 12) / 2;

  return (
    <g>
      {/* Water tank on the roof */}
      <rect x={x + 16} y={top - 22} width="26" height="18" rx="4" fill="#14251C" />
      <path d={`M${x + 20} ${top - 4}v6M${x + 38} ${top - 4}v6`} stroke="#14251C" strokeWidth="3" />
      <rect x={x} y={top} width={width} height={height} fill={wall} />
      <rect x={x - 4} y={top} width={width + 8} height="7" rx="2" fill="#14251C" opacity="0.16" />
      {Array.from({ length: rows * columns }, (_, index) => (
        <rect
          key={index}
          x={left + (index % columns) * 28}
          y={top + 20 + Math.floor(index / columns) * 32}
          width="16"
          height="19"
          rx="2"
          fill={glass}
          opacity={index % 5 === 2 ? 0.4 : 0.85}
        />
      ))}
      <rect x={x + width / 2 - 10} y={GROUND - 26} width="20" height="26" rx="2" fill="#14251C" opacity="0.75" />
    </g>
  );
}

function Tree({ x }) {
  return (
    <g>
      <rect x={x - 3} y={GROUND - 42} width="6" height="42" fill="#14251C" />
      <circle cx={x} cy={GROUND - 58} r="24" fill="#0F6530" />
      <circle cx={x + 13} cy={GROUND - 44} r="16" fill="#15803D" />
    </g>
  );
}

export function StreetScene({ className }) {
  return (
    // "slice" fills the whole width. On phones the sides are cut and the truck stays visible.
    <svg
      viewBox="0 0 1440 350"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="A BinGo truck on a city street, next to three recycling bins"
      className={className}
    >
      {/* The scene-* classes are in globals.css. Layers that are further away move less.
          data-depth is for the mouse, see mouse-depth.jsx. */}
      <g data-depth="10">
        <circle cx="764" cy="112" r="92" fill="#FFDF85" />
      </g>
      <g data-depth="24">
      <g className="scene-far">
        {farBuildings.map(([x, width, height]) => (
          <rect key={x} x={x} y={GROUND - height} width={width} height={height} fill="#F2B51D" />
        ))}
      </g>
      </g>
      <g data-depth="56">
      <g className="scene-near">
        {nearBuildings.map(([x, width, height, wall, glass]) => (
          <Building key={x} x={x} width={width} height={height} wall={wall} glass={glass} />
        ))}
      </g>
      </g>

      {/* Everything that stands on the ground moves together with the road */}
      <g className="scene-ground">
        {[18, 312, 610, 800, 1088, 1250, 1414].map((x) => (
          <Tree key={x} x={x} />
        ))}

        {/* Pavement and road, wider than the picture on both sides */}
        <rect x="-192" y={GROUND} width="1824" height="12" fill="#DDE5DA" />
        <rect x="-192" y={GROUND + 12} width="1824" height="42" fill="#14251C" />
        <path d="M-192 338h1824" stroke="#FFC93C" strokeWidth="4" strokeDasharray="36 28" />

        {[["#15803D", "#FFFFFF"], ["#14251C", "#FFC93C"], ["#0F6530", "#FFC93C"]].map(([color, symbol], index) => (
          <g key={color} transform={`translate(${822 + index * 54} 238)`}>
            <g className="scene-bin" style={{ animationDelay: `${index * 0.6}s` }}>
              <BinShape color={color} symbol={symbol} />
            </g>
          </g>
        ))}
      </g>

      <g transform="translate(500 166)">
        <g className="scene-truck">
          <TruckShape animated />
        </g>
      </g>
    </svg>
  );
}
