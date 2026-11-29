export function MovieDetailsSkeleton() {
    return (
        <div aria-hidden="true" className="space-y-8 animate-pulse">
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
                    <div className="md:col-span-4 lg:col-span-3">
                        <div className="aspect-[2/3] w-full rounded-2xl bg-slate-200 dark:bg-slate-800" />
                    </div>
                    <div className="md:col-span-8 lg:col-span-9 space-y-4">
                        <div className="h-8 w-2/3 rounded-lg bg-slate-200 dark:bg-slate-800" />
                        <div className="h-4 w-1/3 rounded-md bg-slate-200 dark:bg-slate-800" />
                        <div className="flex gap-2 pt-2">
                            <div className="h-6 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
                            <div className="h-6 w-24 rounded-full bg-slate-200 dark:bg-slate-800" />
                            <div className="h-6 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
                        </div>
                        <div className="space-y-2 pt-4">
                            <div className="h-4 w-full rounded-md bg-slate-200 dark:bg-slate-800" />
                            <div className="h-4 w-full rounded-md bg-slate-200 dark:bg-slate-800" />
                            <div className="h-4 w-4/5 rounded-md bg-slate-200 dark:bg-slate-800" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}