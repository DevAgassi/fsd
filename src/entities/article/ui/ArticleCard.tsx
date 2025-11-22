import { Article } from '../model/types';
import { Card } from '@/shared';

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Card padding="md" shadow="md" rounded="lg" interactive>
      <h3 className="text-xl font-bold mb-sm text-secondary-900">{article.title}</h3>
      <p className="text-secondary-600 mb-md">{article.description}</p>
      <div className="flex justify-between text-sm text-secondary-500">
        <span>By {article.author}</span>
        <span>{article.date}</span>
      </div>
    </Card>
  );
}
