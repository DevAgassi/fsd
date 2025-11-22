import { Counter } from "@/features/counter";
import { ArticleCard, fetchArticles, type Article } from "@/entities/article";
import { ArticleForm } from "@/features/article-form";

export default async function Home() {
  const articles: Article[] = await fetchArticles(6);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <main className="container mx-auto px-4 py-12">
        <div className="grid gap-8">
          {/* Hero Section */}
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Welcome to FSD App
            </h1>
            <p className="text-xl text-gray-600">
              A simple Next.js application with Feature-Sliced Design
            </p>
          </div>

          {/* Counter Feature */}
          <div className="flex justify-center">
            <Counter initialValue={0} />
          </div>

          {/* Create Article Form */}
          <div className="max-w-4xl mx-auto w-full">
            <ArticleForm />
          </div>

          {/* Articles Section */}
          <section>
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Latest Articles from API</h2>
            {articles.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2">
                {articles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No articles available</p>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
