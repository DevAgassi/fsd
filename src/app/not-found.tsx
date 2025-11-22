import { Button } from '@/shared';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-warning-50 to-warning-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-lg shadow-lg p-lg max-w-lg mx-auto text-center">
        <div className="mb-md">
          <h1 className="text-6xl font-bold text-warning-600 mb-md">404</h1>
          <h2 className="text-3xl font-bold text-secondary-900 mb-md">
            Сторінка не знайдена
          </h2>
          <p className="text-secondary-600 mb-lg">
            На жаль, сторінка, яку ти шукаєш, не існує.
          </p>
        </div>

        <a href="/">
          <Button variant="primary" size="md">
            Повернутися на головну
          </Button>
        </a>
      </div>
    </div>
  );
}
