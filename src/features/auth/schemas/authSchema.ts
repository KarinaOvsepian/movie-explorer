import { z } from 'zod';

export const authSchema = z.object({
    username: z
        .string()
        .trim()
        .min(3, 'Імʼя користувача має містити щонайменше 3 символи')
        .max(30, 'Імʼя користувача не повинно перевищувати 30 символів'),
    email: z.string().trim().email('Введіть коректну електронну адресу'),
    password: z.string().min(6, 'Пароль має містити щонайменше 6 символів'),
});

export type LoginFormValues = z.infer<typeof authSchema>;