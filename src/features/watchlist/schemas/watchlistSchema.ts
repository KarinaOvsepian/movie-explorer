import { z } from 'zod';
import { RATING_LIMITS, WATCH_STATUS } from '@/shared/config/constants';

export const watchlistSchema = z
    .object({
        status: z.enum([WATCH_STATUS.PLANNED, WATCH_STATUS.WATCHED]),
        userRating: z
            .number()
            .int('Оцінка має бути цілим числом')
            .min(RATING_LIMITS.MIN, `Мінімальна оцінка — ${RATING_LIMITS.MIN}`)
            .max(RATING_LIMITS.MAX, `Максимальна оцінка — ${RATING_LIMITS.MAX}`)
            .nullable(),
        note: z
            .string()
            .trim()
            .max(
                RATING_LIMITS.MAX_NOTE_LENGTH,
                `Відгук не повинен перевищувати ${RATING_LIMITS.MAX_NOTE_LENGTH} символів`
            ),
    })
    .superRefine((data, ctx) => {
        if (data.status === WATCH_STATUS.WATCHED && data.userRating === null) {
            ctx.addIssue({
                code: 'custom',
                path: ['userRating'],
                message: `Оберіть власну оцінку від ${RATING_LIMITS.MIN} до ${RATING_LIMITS.MAX} для переглянутого фільму`,
            });
        }
    });

export type WatchlistFormValues = z.infer<typeof watchlistSchema>;