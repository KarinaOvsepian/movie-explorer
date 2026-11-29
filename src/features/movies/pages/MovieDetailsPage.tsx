import { useParams } from 'react-router';

export function MovieDetailsPage() {
    const { movieId } = useParams();

    return (
        <section className="space-y-4">
            <h1 className="text-2xl font-bold">Деталі фільму #{movieId}</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
                Сторінка детального перегляду фільму, акторів та схожих стрічок.
            </p>
        </section>
    );
}

export default MovieDetailsPage;