export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            About FSD App
          </h1>
          
          <section className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              What is Feature-Sliced Design?
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Feature-Sliced Design (FSD) is an architectural methodology for frontend development
              that organizes code by features and layers. This approach provides:
            </p>
            <ul className="mt-4 space-y-2 text-gray-700">
              <li>• <strong>Clear organization</strong> - Each feature is self-contained</li>
              <li>• <strong>Scalability</strong> - Easy to add new features</li>
              <li>• <strong>Maintainability</strong> - Clear separation of concerns</li>
              <li>• <strong>Reusability</strong> - Shared utilities and components</li>
            </ul>
          </section>

          <section className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Project Structure
            </h2>
            <div className="bg-gray-50 p-4 rounded font-mono text-sm space-y-1 text-gray-700">
              <div>src/</div>
              <div className="ml-4">├── app/ (Next.js App Router)</div>
              <div className="ml-4">├── features/ (User-facing features)</div>
              <div className="ml-4">├── entities/ (Business domain entities)</div>
              <div className="ml-4">├── widgets/ (Composite components)</div>
              <div className="ml-4">├── shared/ (Shared utilities and UI)</div>
              <div className="ml-4">└── pages/ (Page components)</div>
            </div>
          </section>

          <section className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Getting Started
            </h2>
            <p className="text-gray-700 mb-4">
              This project demonstrates a simple Next.js application with FSD architecture.
              It includes:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li>✓ A Counter feature for state management</li>
              <li>✓ Article entities for displaying content</li>
              <li>✓ Header widget as a composite component</li>
              <li>✓ Shared utilities and UI components</li>
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
