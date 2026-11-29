export function formatRuntime(runtimeMinutes: number | null): string {
    if (!runtimeMinutes || runtimeMinutes <= 0) return 'Не вказано';
    const hours = Math.floor(runtimeMinutes / 60);
    const minutes = runtimeMinutes % 60;

    if (hours === 0) return `${minutes} хв`;
    if (minutes === 0) return `${hours} год`;
    return `${hours} год ${minutes} хв`;
}

export function formatReleaseDate(releaseDate: string): string {
    if (!releaseDate) return 'Дата невідома';
    const parsed = new Date(releaseDate);
    if (Number.isNaN(parsed.getTime())) return releaseDate;

    return parsed.toLocaleDateString('uk-UA', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

export function formatCurrency(amount: number): string {
    if (!amount || amount <= 0) return 'Не вказано';
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
    }).format(amount);
}