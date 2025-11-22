import { z } from "zod";

// Схема для Post з API JSONPlaceholder
export const PostSchema = z.object({
  userId: z.number(),
  id: z.number(),
  title: z.string(),
  body: z.string(),
});

export type Post = z.infer<typeof PostSchema>;

// Схема для нашого Article (домен-сутність)
export const ArticleSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  author: z.string(),
  date: z.string(),
});

export type Article = z.infer<typeof ArticleSchema>;
