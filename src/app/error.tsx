'use client';

import { useEffect } from 'react';
import { Button } from '@/shared';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('Application Error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-error-50 to-error-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-lg shadow-lg p-lg max-w-lg mx-auto text-center">
        <div className="mb-md">
          <h2 className="text-3xl font-bold text-error-600 mb-md">
            Щось пішло не так
          </h2>
          <p className="text-secondary-600 mb-md">
            На жаль, сталася помилка. Будь ласка, спробуй ще раз.
          </p>
          {error.message && (
            <p className="text-sm text-secondary-500 mb-lg bg-secondary-50 p-md rounded-md">
              {error.message}
            </p>
          )}
        </div>

        <div className="flex gap-md justify-center">
          <Button
            onClick={() => reset()}
            variant="primary"
            size="md"
          >
            Спробувати ще раз
          </Button>
          <Button
            onClick={() => window.location.href = '/'}
            variant="secondary"
            size="md"
          >
            На головну
          </Button>
        </div>
      </div>
    </div>
  );
}
