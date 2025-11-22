import { z } from 'zod';

// Схема для створення нового Article (специфічна для форми)
export const CreateArticleSchema = z.object({
  title: z.string().min(3, 'Назва повинна мати мінімум 3 символи'),
  description: z.string().min(10, 'Опис повинен мати мінимум 10 символів'),
  author: z.string().min(2, 'Ім\'я автора повинно мати мінимум 2 символи'),
});

export type CreateArticle = z.infer<typeof CreateArticleSchema>;
