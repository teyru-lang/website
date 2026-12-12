const layers = [
  { y: 326, top: "graphite", edge: "#161718", detail: "mesh" },
  { y: 234, top: "silver", edge: "#999993", detail: "lines" },
  { y: 142, top: "orange", edge: "#c53a11", detail: "logo" },
];
const face =
  "M-166 -10 -18 -89 Q0 -98 18 -89 L166 -10 Q184 0 166 10 L18 89 Q0 98 -18 89 L-166 10 Q-184 0 -166 -10Z";

export function Stack() {
  return (
    <svg
      viewBox="0 0 550 480"
      aria-hidden="true"
      className="w-full overflow-visible"
    >
      <defs>
        {Object.entries({
          orange: ["#ff8740", "#ff4818"],
          silver: ["#fefdf7", "#c9c9c6"],
          graphite: ["#505054", "#242527"],
        }).map(([name, colors]) => (
          <linearGradient id={name} key={name} x2=".35" y2="1">
            <stop stopColor={colors[0]} />
            <stop offset="1" stopColor={colors[1]} />
          </linearGradient>
        ))}
        <pattern id="mesh" width="12" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1" fill="#fff" opacity=".42" />
        </pattern>
        <pattern id="lines" width="8" height="4" patternUnits="userSpaceOnUse">
          <path d="m0 4 8-4" stroke="#787871" strokeWidth=".65" />
        </pattern>
        <linearGradient id="side">
          <stop stopColor="white" stopOpacity=".2" />
          <stop offset=".48" stopColor="white" stopOpacity=".15" />
          <stop offset=".54" stopOpacity=".18" />
          <stop offset="1" stopOpacity=".01" />
        </linearGradient>
        <filter id="shadow" x="-40%" y="-60%" width="180%" height="230%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>
      <g
        stroke="currentColor"
        strokeWidth="1"
        opacity=".28"
        strokeDasharray="4 5"
        fill="none"
      >
        <path d="m37 274 240-129 240 129-240 129zM109 144v210m336-210v210M277 40v404M40 200l410 220M505 202 95 422" />
      </g>
      {layers.map(({ y, edge, top, detail }) => (
        <g key={top} transform={`translate(277 ${y})`}>
          <path
            d={face}
            transform="translate(0 43)"
            fill="#161212"
            opacity=".32"
            filter="url(#shadow)"
          />
          <path d={face} transform="translate(0 20)" fill={edge} />
          <rect x="-175" width="350" height="20" fill={edge} />
          <path
            d="M-175 0v20q0 5 9 10L-18 109q18 9 36 0l148-79q9-5 9-10V0Z"
            fill="url(#side)"
          />
          <path
            d={face}
            fill={`url(#${top})`}
            stroke="#fff"
            strokeOpacity=".64"
          />
          {detail === "logo" ? (
            <g transform="matrix(1 .53 -1 .53 0 0)" fill="#fff">
              <path d="M-55 -46H60L44 -16H-39ZM-14 -5H18L2 51H-30Z" />
            </g>
          ) : (
            <path d={face} fill={`url(#${detail})`} />
          )}
          {[0, 1, 2].map((i) => (
            <circle
              key={i}
              cx={-137 + i * 9}
              cy={38 + i * 4.8}
              r="2.3"
              fill={top === "orange" ? "#fff" : "#ff6628"}
            />
          ))}
        </g>
      ))}
      <g fill="currentColor" fontSize="13" fontFamily="var(--font-geist-mono)">
        {[
          [408, 111, 472, 67, ".teyru"],
          [142, 248, 77, 208, "C / IR"],
          [417, 363, 466, 405, "binary"],
        ].map(([x, y, a, b, label]) => (
          <g key={label}>
            <path
              d={`M${x} ${y} L${a} ${b}h${Number(a) < 100 ? -58 : 64}`}
              fill="none"
              stroke="currentColor"
              opacity=".55"
            />
            <circle cx={x} cy={y} r="3" />
            <text x={Number(a) < 100 ? 22 : 469} y={Number(b) - 8}>
              {label}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
