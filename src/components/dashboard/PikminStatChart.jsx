import React from 'react';
import { BarChart, Bar, Tooltip, LabelList, XAxis } from 'recharts';
import { useTranslation } from '../../i18n';
import ChartTooltip from './ChartTooltip';

// Custom helper for consistent randomness based on index
const usePseudoRandom = (seed) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
};

// Organic Flower Bar Shape
const FlowerBar = (props) => {
    const { x, y, width, height, payload, index, flowerSize = 44, isCompact = false } = props;

    // Safety check
    if (!height || height <= 0) return null;

    const flowerImage = `${import.meta.env.BASE_URL}assets/flowers/${payload.type}.png`;
    const stemColor = '#8fa876'; // Natural moss green

    // Keep organic curve subtle on compact widths so bars never overlap
    const curveIntensity = isCompact ? 2.5 : 5;
    const curveDir = index % 2 === 0 ? 1 : -1;
    const randomOffset = (usePseudoRandom(index) - 0.5) * (isCompact ? 2 : 5);

    // Coordinates
    const startX = x + width / 2;
    const startY = y + height; // Bottom
    const endX = startX + (curveIntensity * curveDir) + randomOffset;
    const endY = y + Math.min(height * 0.28, 12); // Top of stem tucked right behind flower

    // Control point for the curve (Quadratic Bezier)
    const ctrlX = startX + (curveIntensity * -curveDir);
    const ctrlY = startY - (height * 0.5);

    const stemPath = `M${startX},${startY} Q${ctrlX},${ctrlY} ${endX},${endY}`;

    // Leaf Logic
    const hasRightLeaf = index % 3 !== 0;
    const hasLeftLeaf = index % 3 !== 1;
    const leafScale = isCompact ? 0.28 : 0.38;

    const drawLeaf = (tx, ty, scale, rotation) => (
        <path
            d="M0,0 Q15,-10 30,0 Q15,10 0,0"
            transform={`translate(${tx}, ${ty}) scale(${scale}) rotate(${rotation})`}
            fill={stemColor}
            opacity={0.8}
        />
    );

    const midT = 0.6;
    const leafX = (1 - midT) * (1 - midT) * startX + 2 * (1 - midT) * midT * ctrlX + midT * midT * endX;
    const leafY = (1 - midT) * (1 - midT) * startY + 2 * (1 - midT) * midT * ctrlY + midT * midT * endY;

    return (
        <g>
            {/* Stem */}
            <path
                d={stemPath}
                stroke={stemColor}
                strokeWidth={isCompact ? 3.5 : 5}
                fill="none"
                strokeLinecap="round"
            />

            {/* Leaves (skip on very short stems so they don't poke below baseline) */}
            {height > 26 && hasRightLeaf && drawLeaf(leafX, leafY, leafScale, -45 + (curveDir * 10))}
            {height > 34 && hasLeftLeaf && drawLeaf(leafX, leafY + (isCompact ? 10 : 14), leafScale * 0.8, 135 + (curveDir * 10))}

            {/* Flower Head */}
            <image
                href={flowerImage}
                x={endX - flowerSize / 2}
                y={y - flowerSize * 0.5}
                height={flowerSize}
                width={flowerSize}
                preserveAspectRatio="xMidYMid meet"
                style={{ filter: 'drop-shadow(0 2px 3px rgba(29, 59, 35, 0.14))' }}
            />
        </g>
    );
};

const PikminStatChart = ({ data, title, subtitle, height = 270, barSize = 36, transparent = false }) => {
    const { t } = useTranslation();
    const hasData = data && data.length > 0 && data.some(item => item.value > 0);
    const containerRef = React.useRef(null);
    const [chartSize, setChartSize] = React.useState({ width: 0, height: 0 });

    React.useEffect(() => {
        const node = containerRef.current;
        if (!node) return undefined;

        const updateSize = () => {
            const rect = node.getBoundingClientRect();
            setChartSize({
                width: Math.max(0, Math.floor(rect.width)),
                height: Math.max(0, Math.floor(rect.height)),
            });
        };

        updateSize();

        if (typeof ResizeObserver === 'undefined') {
            return undefined;
        }

        const observer = new ResizeObserver(updateSize);
        observer.observe(node);
        return () => observer.disconnect();
    }, [height]);

    const isChartReady = chartSize.width > 0 && chartSize.height > 0;
    const itemCount = Math.max((data?.length || 1), 1);
    const horizontalMargin = 10;
    const slotWidth = Math.max(22, Math.floor((chartSize.width - horizontalMargin * 2) / itemCount));
    const isCompactWidth = chartSize.width < 400 || slotWidth < 46;
    const effectiveBarSize = Math.min(barSize, Math.max(12, Math.floor(slotWidth * 0.65)));
    const flowerSize = Math.min(44, Math.max(24, Math.floor(slotWidth * 0.85)));
    const topLabelOffset = Math.ceil(flowerSize * 0.55) + 8;
    const topMargin = topLabelOffset + 22;

    return (
        <div className={`flex flex-col gap-3 h-full min-w-0 ${transparent ? '' : 'p-6 bg-white/80 backdrop-blur-md rounded-[2.5rem] shadow-sm border border-stone-100'}`}>
            {title && (
                <div className="mb-1 pl-1">
                    {subtitle && (
                        <span className="block text-[10px] font-bold text-journal-muted/80 uppercase tracking-widest mb-1">
                            {subtitle}
                        </span>
                    )}
                    <h3 className="text-lg font-black text-journal-ink leading-none">
                        {title}
                    </h3>
                </div>
            )}

            <div ref={containerRef} className="w-full min-w-0 overflow-hidden" style={{ height: height, minHeight: 240 }}>
                {hasData && isChartReady ? (
                    <BarChart
                        width={chartSize.width}
                        height={chartSize.height}
                        data={data}
                        margin={{ top: topMargin, right: horizontalMargin, left: horizontalMargin, bottom: 26 }}
                        barCategoryGap="12%"
                    >
                        <Tooltip
                            content={<ChartTooltip />}
                            cursor={{ fill: 'rgba(82, 183, 57, 0.06)' }}
                            wrapperStyle={{ outline: 'none' }}
                        />

                        <XAxis dataKey="name" hide />

                        <Bar
                            dataKey="value"
                            barSize={effectiveBarSize}
                            shape={<FlowerBar flowerSize={flowerSize} isCompact={isCompactWidth} />}
                            animationDuration={900}
                            animationBegin={100}
                        >
                            {/* 數值標籤 (Bar 上方 - 避開花朵與頂部裁切) */}
                            <LabelList
                                dataKey="value"
                                position="top"
                                offset={topLabelOffset}
                                style={{
                                    fill: '#57534e',
                                    fontSize: isCompactWidth ? '10px' : '12px',
                                    fontWeight: '800',
                                    fontFamily: 'JetBrains Mono, monospace'
                                }}
                            />

                            {/* 類別標籤 (Bar 下方) */}
                            <LabelList
                                dataKey="name"
                                position="bottom"
                                offset={isCompactWidth ? 8 : 10}
                                style={{
                                    fill: '#638260',
                                    fontSize: isCompactWidth ? '9px' : '11px',
                                    fontWeight: '700'
                                }}
                            />
                        </Bar>
                    </BarChart>
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-journal-muted/60 gap-2">
                        <div className="w-12 h-12 rounded-full bg-journal-line/40 flex items-center justify-center">
                            <span className="text-2xl">🍃</span>
                        </div>
                        <span className="font-semibold text-sm">{t('dashboard.no_chart_data')}</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PikminStatChart;