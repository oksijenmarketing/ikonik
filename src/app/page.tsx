import HeroSection from "@/components/HeroSection";
import CategoryFilter from "@/components/CategoryFilter";
import MarketCard from "@/components/MarketCard";
import { markets, getTrendingMarkets } from "@/lib/data";

export default function Home() {
  const trending = getTrendingMarkets();

  return (
    <div>
      <HeroSection />

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Trend Marketler</h2>
          <span className="rounded-full bg-ikonik-red/10 px-3 py-1 text-sm font-medium text-ikonik-red">
            {trending.length} market
          </span>
        </div>

        <div className="mb-4">
          <CategoryFilter active="all" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trending.map((market, i) => (
            <div
              key={market.id}
              className="animate-slide-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <MarketCard market={market} />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Tüm Marketler</h2>
          <div className="flex items-center gap-2">
            <select className="rounded-lg border border-ikonik-border bg-ikonik-card px-3 py-2 text-sm text-white outline-none focus:border-ikonik-red">
              <option>En Popüler</option>
              <option>En Yeni</option>
              <option>En Yüksek Hacim</option>
              <option>Bitiş Tarihi</option>
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {markets.map((market, i) => (
            <div
              key={market.id}
              className="animate-slide-up"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <MarketCard market={market} />
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-ikonik-border bg-ikonik-dark/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="mb-10 text-center text-2xl font-bold text-white">
            Nasıl Çalışır?
          </h2>
          <div className="grid gap-8 sm:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-ikonik-red/10 text-2xl">
                🔍
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">
                1. Market Seç
              </h3>
              <p className="text-sm text-ikonik-muted">
                Siyaset, spor, kripto ve daha fazla kategoride yüzlerce market
                arasından seçim yap.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-ikonik-red/10 text-2xl">
                📊
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">
                2. Pozisyon Al
              </h3>
              <p className="text-sm text-ikonik-muted">
                Bir olayın gerçekleşeceğine veya gerçekleşmeyeceğine dair
                &quot;Evet&quot; ya da &quot;Hayır&quot; hisseleri al.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-ikonik-red/10 text-2xl">
                💰
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">
                3. Kazan
              </h3>
              <p className="text-sm text-ikonik-muted">
                Tahminlerin doğru çıktığında hisse başına ₺1 kazan. İstediğin
                zaman satabilirsin.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
