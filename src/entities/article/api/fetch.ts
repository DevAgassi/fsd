import { PostSchema, ArticleSchema } from '../model/schemas';
import type { Post, Article } from '../model/schemas';

/**
 * Отримання статей з API
 * Це специфічна для сутності Article операція
 */
export async function fetchArticles(limit: number = 6): Promise<Article[]> {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=' + limit);
    
    if (!response.ok) {
      throw new Error('Failed to fetch articles');
    }
    
    const posts = await response.json();
    
    // Валідуємо API response з Zod
    const validatedPosts = posts.map((post: unknown) => {
      const validPost = PostSchema.parse(post);
      return validPost;
    });

    // Трансформуємо в наш формат Article
    const articles = validatedPosts.map((post: Post) => {
      const article: Article = {
        id: String(post.id),
        title: post.title,
        description: post.body,
        author: `User ${post.userId}`,
        date: new Date().toLocaleDateString('uk-UA'),
      };
      return ArticleSchema.parse(article);
    });

    return articles;
  } catch (error) {
    console.error('Error fetching articles:', error);
    return [];
  }
}
