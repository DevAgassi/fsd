/**
 * shared/lib/api.ts
 * Загальні утиліти для API запитів
 * 
 * Специфічні функції для отримання даних мають бути в відповідних сутностях/фічах:
 * - entities/article/api/fetch.ts - для отримання статей
 * - features/article-form/api/create.ts - для створення статей
 */

export type ApiErrorResponse = {
  message: string;
  status: number;
};

/**
 * Обробка помилок API
 */
export function handleApiError(error: unknown): ApiErrorResponse {
  if (error instanceof Error) {
    return {
      message: error.message,
      status: 500,
    };
  }
  return {
    message: 'Unknown error occurred',
    status: 500,
  };
}

