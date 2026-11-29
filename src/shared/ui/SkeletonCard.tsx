export function SkeletonCard() {
    return (
        <div
            aria-hidden="true"
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 animate-pulse"
        >
            <div className="aspect-[2/3] w-full bg-slate-200 dark:bg-slate-800" />
            <div className="p-4 space-y-2.5">
                <div className="h-4 w-3/4 rounded-md bg-slate-200 dark:bg-slate-800" />
                <div className="h-3 w-full rounded-md bg-slate-200 dark:bg-slate-800" />
                <div className="h-3 w-5/6 rounded-md bg-slate-200 dark:bg-slate-800" />
            </div>
        </div>
    );
}

interface MoviesGridSkeletonProps {
    count?: number;
}

export function MoviesGridSkeleton({ count = 8 }: MoviesGridSkeletonProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: count }, (_, index) => (
                <SkeletonCard key={index} />
            ))}
        </div>
    );
}