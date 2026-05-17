import CategoryFilter from "@/components/CategoryFilter";
import MarketCard from "@/components/MarketCard";
import { categories, getMarketsByCategory } from "@/lib/data";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return categories
    .filter((c) => c.slug !== "all")
    .map((c) => ({ slug: c.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryMarkets = getMarketsByCategory(slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-ikonik-muted transition-colors hover:text-white"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Ana Sayfa
        </Link>
      </div>

      <div className="mb-8">
        <div className="mb-2 flex items-center gap-3">
          <span className="text-3xl">{category.icon}</span>
          <h1 className="text-3xl font-bold text-white">{category.name}</h1>
        </div>
        <p className="text-ikonik-muted">
          {category.name} kategorisinde {categoryMarkets.length} aktif market
          bulunmaktadır.
        </p>
      </div>

      <div className="mb-6">
        <CategoryFilter active={slug} />
      </div>

      {categoryMarkets.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categoryMarkets.map((market, i) => (
            <div
              key={market.id}
              className="animate-slide-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <MarketCard market={market} />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-ikonik-border bg-ikonik-card py-16">
          <span className="mb-4 text-4xl">📭</span>
          <h3 className="mb-2 text-lg font-semibold text-white">
            Henüz market yok
          </h3>
          <p className="text-sm text-ikonik-muted">
            Bu kategoride yakında yeni marketler eklenecek.
          </p>
        </div>
      )}
    </div>
  );
}
