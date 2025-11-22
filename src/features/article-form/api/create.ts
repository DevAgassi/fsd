import { ArticleSchema } from '@/entities/article/model/schemas';
import { CreateArticleSchema } from '../model/schemas';
import type { CreateArticle } from '../model/schemas';
import type { Article } from '@/entities/article/model/schemas';

/**
 * Створення нової статті
 * Це дія користувача (feature)
 */
export async function createArticle(data: CreateArticle): Promise<Article | null> {
  try {
    // Валідуємо вхідні дані
    const validatedData = CreateArticleSchema.parse(data);

    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: validatedData.title,
        body: validatedData.description,
        userId: 1,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to create article');
    }

    const createdPost = await response.json();
    
    // Валідуємо результат з PostSchema
    const { PostSchema } = await import('@/entities/article/model/schemas');
    const validPost = PostSchema.parse(createdPost);

    const article: Article = {
      id: String(validPost.id),
      title: validPost.title,
      description: validPost.body,
      author: `User ${validPost.userId}`,
      date: new Date().toLocaleDateString('uk-UA'),
    };

    return ArticleSchema.parse(article);
  } catch (error) {
    console.error('Error creating article:', error);
    return null;
  }
}
