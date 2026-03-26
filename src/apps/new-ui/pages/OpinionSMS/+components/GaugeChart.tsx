import { Cell, Pie, PieChart } from "recharts";

type ChartEntry = { name: string; value: number; color: string };

type Props = {
    data?: ChartEntry[];
    value?: number; // 0..100 (percentage)
    width?: number;
    height?: number;
    needleWidthOverride?: number | null;
};

const clamp = (v: number, a = 0, b = 100) => Math.max(a, Math.min(b, v));

export default function GaugeChart({
    data = [
        { name: "A", value: 30, color: "#FF6B6B" },
        { name: "B", value: 40, color: "#FFD56B" },
        { name: "C", value: 30, color: "#5FD0B8" },
    ],
    value = 0,
    width = 300,
    height = 160,
    needleWidthOverride = null,
}: Props) {
    const pct = clamp(value, 0, 100);

    const cx = width / 2;
    const cy = Math.round(height * 0.95);
    const maxOuter = Math.min(width / 2 - 4, height * 0.95 - 4);
    const outerR = Math.round(maxOuter * 0.92);
    const innerR = Math.round(outerR * 0.55);
    const borderThickness = Math.max(8, Math.round(outerR * 0.13));

    const angleDeg = 180 * (1 - pct / 100);
    // const RAD = Math.PI / 180;
    // const angRad = (angleDeg - 90) * RAD;

    // const needleLength = (innerR + (outerR - innerR) * 0.98) * 0.6;

    const needleWidth = needleWidthOverride ?? Math.max(10, Math.round(outerR * 0.1));

    // const perpX = Math.cos(angRad + Math.PI / 2);
    // const perpY = Math.sin(angRad + Math.PI / 2);

    // const baseLeftX = cx + (needleWidth / 2) * perpX;
    // const baseLeftY = cy + (needleWidth / 2) * perpY;
    // const baseRightX = cx - (needleWidth / 2) * perpX;
    // const baseRightY = cy - (needleWidth / 2) * perpY;

    // const tipInset = Math.max(2, Math.round(needleWidth * 0.08));
    // const tipAdjX = cx + (needleLength - tipInset) * Math.cos(angRad);
    // const tipAdjY = cy + (needleLength - tipInset) * Math.sin(angRad);

    // const tipRadius = Math.max(5, Math.round(needleWidth * 0.45));

    const hubOuter = Math.max(6, Math.round(needleWidth * 0.85));
    const hubInner = Math.max(4, Math.round(needleWidth * 0.45));

    const svgHubX = 78;
    const svgHubY = 11.5;
    const svgHubR = 6;
    const scale = hubOuter / svgHubR;
    const x0s = svgHubX * scale;
    const y0s = svgHubY * scale;
    const dx = cx - x0s;
    const dy = cy - y0s;
    const rotateDeg = angleDeg - 90;

    const semiPath = (r: number) => {
        const sx = cx - r;
        const sy = cy;
        const ex = cx + r;
        const ey = cy;
        return `M ${sx} ${sy} A ${r} ${r} 0 0 1 ${ex} ${ey}`;
    };

    return (
        <div style={{ width, height, pointerEvents: "none", userSelect: "none" }} aria-hidden>
            <PieChart width={width} height={height}>
                <g>
                    <path
                        d={semiPath(outerR + borderThickness / 2)}
                        stroke="#ffffff"
                        strokeWidth={borderThickness}
                        strokeLinecap="round"
                        fill="none"
                        opacity={1}
                    />
                </g>

                <Pie
                    dataKey="value"
                    startAngle={180}
                    endAngle={0}
                    data={data}
                    cx={cx}
                    cy={cy}
                    innerRadius={innerR}
                    outerRadius={outerR}
                    paddingAngle={2}
                    stroke="none"
                >
                    {data.map((entry) => (
                        <Cell key={`cell-${entry.name}`} fill={entry.color} />
                    ))}
                </Pie>

                <g>
                    <circle cx={cx} cy={cy} r={innerR * 0.86} fill="#ffffff" />
                </g>

                <g
                    transform={`translate(${dx}, ${dy}) rotate(${rotateDeg} ${x0s} ${y0s}) scale(${scale})`}
                    style={{ pointerEvents: "none" }}
                >
                    <path
                        d="M78 1.5C83.5228 1.5 88 5.97715 88 11.5C88 17.0228 83.5229 21.5 78 21.5C73.548 21.5 25.9136 15.0019 7.60889 12.4821C6.45884 12.3237 6.45884 10.6763 7.60889 10.5179C25.9136 7.99805 73.548 1.5 78 1.5Z"
                        fill="#ccc"
                    />
                    <path
                        d="M7.67676 11.9863C7.10295 11.907 7.10295 11.093 7.67676 11.0137C16.8289 9.75377 33.3128 7.49887 48.0645 5.55957C55.4403 4.58992 62.3818 3.69902 67.7568 3.05078C73.1536 2.39992 76.9255 2 78 2C83.2467 2 87.5 6.25329 87.5 11.5C87.5 16.7467 83.2467 21 78 21C76.9255 21 73.1536 20.6001 67.7568 19.9492C62.3818 19.301 55.4403 18.4101 48.0645 17.4404C33.3128 15.5011 16.8289 13.2462 7.67676 11.9863Z"
                        fill="#f2f2f2"
                        strokeWidth={1}
                    />

                    <circle cx={78} cy={11.5} r={6} fill="#D9D9D9" />
                </g>

                <g style={{ pointerEvents: "none" }}>
                    <circle cx={cx} cy={cy} r={hubOuter} fill="#ffffff" stroke="#ffffff" strokeWidth={1} />
                    <circle cx={cx} cy={cy} r={hubInner} fill="#D9D9D9" />
                </g>

                <g>
                    <ellipse
                        cx={cx}
                        cy={cy + outerR * 0.16}
                        rx={outerR * 0.9}
                        ry={outerR * 0.14}
                        fill="#000"
                        opacity={0.02}
                    />
                </g>
            </PieChart>
        </div>
    );
}
