'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { createArticle } from '../api/create';
import { CreateArticleSchema } from '../model/schemas';
import { Button } from '@/shared';
import type { CreateArticle } from '../model/schemas';

interface ArticleFormProps {
  onSuccess?: () => void;
}

export function ArticleForm({ onSuccess }: ArticleFormProps) {
  const [formData, setFormData] = useState<CreateArticle>({
    title: '',
    description: '',
    author: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Очищаємо помилку для цього поля при редагуванні
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    try {
      // Валідуємо дані з Zod
      const validatedData = CreateArticleSchema.parse(formData);
      
      // Відправляємо на сервер
      const result = await createArticle(validatedData);

      if (result) {
        toast.success('Стаття успішно створена!');
        setFormData({
          title: '',
          description: '',
          author: '',
        });
        onSuccess?.();
      } else {
        toast.error('Помилка при створенні статті');
      }
    } catch (error) {
      if (error instanceof Error) {
        // Обробляємо Zod помилки
        try {
          interface ZodError {
            path: (string | number)[];
            message: string;
          }
          const parsed: ZodError[] = JSON.parse(error.message);
          const newErrors: Record<string, string> = {};
          parsed.forEach((err: ZodError) => {
            newErrors[String(err.path[0])] = err.message;
          });
          setErrors(newErrors);
        } catch {
          toast.error(error.message);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-lg">
      <h2 className="text-2xl font-bold mb-lg text-secondary-900">Додати нову статтю</h2>

      <div className="space-y-md">
        {/* Title */}
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-secondary-700 mb-xs">
            Назва
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Введіть назву статті"
            className="w-full px-md py-sm border border-secondary-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          {errors.title && (
            <p className="text-error-600 text-xs mt-xs">{errors.title}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-secondary-700 mb-xs">
            Опис
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Введіть опис статті"
            rows={5}
            className="w-full px-md py-sm border border-secondary-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          {errors.description && (
            <p className="text-error-600 text-xs mt-xs">{errors.description}</p>
          )}
        </div>

        {/* Author */}
        <div>
          <label htmlFor="author" className="block text-sm font-medium text-secondary-700 mb-xs">
            Автор
          </label>
          <input
            type="text"
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            placeholder="Введіть ім'я автора"
            className="w-full px-md py-sm border border-secondary-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          {errors.author && (
            <p className="text-error-600 text-xs mt-xs">{errors.author}</p>
          )}
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={loading}
          isLoading={loading}
          variant="primary"
          size="md"
        >
          {loading ? 'Завантаження...' : 'Створити статтю'}
        </Button>
      </div>
    </form>
  );
}
