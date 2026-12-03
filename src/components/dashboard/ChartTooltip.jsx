import React from 'react';
import { useTranslation } from '../../i18n';

const ChartTooltip = ({ active, payload }) => {
    const { t } = useTranslation();
    if (active && payload && payload.length) {
        const data = payload[0].payload;
        const color = data.fill || data.color || '#666';

        return (
            <div className="bg-white/95 backdrop-blur-xl border border-journal-line p-3 rounded-xl shadow-xl animate-[scale-in_0.1s_ease-out]">
                <div className="flex items-center gap-2 mb-1">
                    <div
                        className="w-3 h-3 rounded-full shadow-sm border border-black/10"
                        style={{ backgroundColor: color }}
                    />
                    <p className="text-sm font-black text-journal-ink">{data.name}</p>
                </div>
                <div className="flex items-baseline gap-1 pl-5">
                    <span className="text-xl font-bold text-journal-ink tabular-nums">
                        {data.value}
                    </span>
                    <span className="text-xs font-bold text-journal-muted uppercase tracking-widest">
                        {t('dashboard.items_unit')}
                    </span>
                </div>
                {/* Optional Percentage if available */}
                {data.totalValue && (
                    <div className="pl-5 text-xs font-bold text-journal-muted mt-0.5">
                        {Math.round((data.value / data.totalValue) * 100)}%
                    </div>
                )}
            </div>
        );
    }
    return null;
};

export default ChartTooltip;
