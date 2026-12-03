import React from 'react';
import { Sprout, Heart, Check, CircleDashed } from 'lucide-react';
import { DECOR_STATUS } from '../../constants';

const StatusIcon = ({ status, size = 16, variant = 'full' }) => {
    // Minimal variant (used in lists & context menu)
    if (variant === 'minimal') {
        switch (status) {
            case DECOR_STATUS.NOT_COLLECTED:
                return <CircleDashed size={size} className="text-journal-muted/65" strokeWidth={2.2} />;
            case DECOR_STATUS.SEEDLING:
                return <Sprout size={size} className="text-amber-500" />;
            case DECOR_STATUS.GROWING:
                return <Heart size={size} className="bg-pink-100 rounded-full text-pink-500 p-0.5" />;
            case DECOR_STATUS.COLLECTED:
                return <Check size={size} className="bg-brand-primary rounded-full text-white p-0.5" strokeWidth={3} />;
            default: return null;
        }
    }

    // Full variant (used in cards/grid/home guide/dashboard watermarks)
    switch (status) {
        case DECOR_STATUS.NOT_COLLECTED:
            return (
                <div className="flex items-center justify-center w-full h-full bg-journal-line/50 rounded-full text-journal-muted/75 border border-journal-muted/20">
                    <CircleDashed size={size * 1.15} strokeWidth={2} />
                </div>
            );
        case DECOR_STATUS.SEEDLING:
            return (
                <div className="flex items-center justify-center w-full h-full bg-amber-100 rounded-full text-amber-600 shadow-sm border border-amber-200">
                    <Sprout size={size * 1.2} strokeWidth={2.5} />
                </div>
            );
        case DECOR_STATUS.GROWING:
            return (
                <div className="flex items-center justify-center w-full h-full bg-pink-100 rounded-full text-pink-500 shadow-sm border border-pink-200 animate-[pulse_2s_infinite]">
                    <Heart size={size * 1.2} fill="currentColor" className="opacity-80" />
                </div>
            );
        case DECOR_STATUS.COLLECTED:
            return (
                <div className="flex items-center justify-center w-full h-full bg-brand-primary rounded-full text-white shadow-sm ring-2 ring-white">
                    <Check size={size * 1.4} strokeWidth={4} />
                </div>
            );
        default: return null;
    }
};

export default StatusIcon;
