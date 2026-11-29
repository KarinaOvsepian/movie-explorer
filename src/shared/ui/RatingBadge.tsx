interface RatingBadgeProps {
    rating: number;
    label?: string;
}

function getBadgeTone(rating: number): string {
    if (rating <= 0) {
        return 'bg-slate-700/85 text-slate-200 border-slate-600';
    }
    if (rating >= 7.5) {
        return 'bg-emerald-600/90 text-white border-emerald-400/50';
    }
    if (rating >= 5.5) {
        return 'bg-amber-500/95 text-slate-950 border-amber-300/60';
    }
    return 'bg-rose-600/90 text-white border-rose-400/50';
}

export function RatingBadge({ rating, label }: RatingBadgeProps) {
    const formatted = rating > 0 ? rating.toFixed(1) : 'NR';

    return (
        <span
            title={label ? `${label}: ${formatted}` : `Рейтинг: ${formatted}`}
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-xs font-bold shadow-xs backdrop-blur-xs ${getBadgeTone(
                rating
            )}`}
        >
      <span aria-hidden="true">★</span>
      <span>{formatted}</span>
    </span>
    );
}