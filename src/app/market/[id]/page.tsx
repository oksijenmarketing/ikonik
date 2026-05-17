import { markets, getMarketById } from "@/lib/data";
import TradePanel from "@/components/TradePanel";
import Link from "next/link";
import { notFound } from "next/navigation";

function getCategoryLabel(cat: string) {
  const map: Record<string, string> = {
    kripto: "Kripto",
    spor: "Spor",
    siyaset: "Siyaset",
    teknoloji: "Teknoloji",
    ekonomi: "Ekonomi",
    bilim: "Bilim",
  };
  return map[cat] || cat;
}

export function generateStaticParams() {
  return markets.map((m) => ({ id: m.id }));
}

export default async function MarketPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const market = getMarketById(id);

  if (!market) {
    notFound();
  }

  const yesPercent = Math.round(market.yesPrice * 100);
  const noPercent = Math.round(market.noPrice * 100);

  const endDate = new Date(market.endDate);
  const now = new Date();
  const daysLeft = Math.max(
    0,
    Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
  );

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
          Marketlere Dön
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Link
              href={`/category/${market.category}`}
              className="rounded-md bg-ikonik-red/10 px-3 py-1 text-sm font-medium text-ikonik-red hover:bg-ikonik-red/20"
            >
              {getCategoryLabel(market.category)}
            </Link>
            {market.trending && (
              <span className="rounded-md bg-orange-500/10 px-3 py-1 text-sm font-medium text-orange-400">
                Trend
              </span>
            )}
            <span className="rounded-md bg-ikonik-dark px-3 py-1 text-sm text-ikonik-muted">
              {daysLeft} gün kaldı
            </span>
          </div>

          <h1 className="mb-4 text-2xl font-bold text-white sm:text-3xl">
            {market.title}
          </h1>

          <p className="mb-8 text-base text-ikonik-muted">
            {market.description}
          </p>

          <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-ikonik-border bg-ikonik-card p-4">
              <div className="text-sm text-ikonik-muted">Hacim</div>
              <div className="mt-1 text-lg font-bold text-white">
                {market.volume}
              </div>
            </div>
            <div className="rounded-xl border border-ikonik-border bg-ikonik-card p-4">
              <div className="text-sm text-ikonik-muted">Likidite</div>
              <div className="mt-1 text-lg font-bold text-white">
                {market.liquidity}
              </div>
            </div>
            <div className="rounded-xl border border-ikonik-border bg-ikonik-card p-4">
              <div className="text-sm text-ikonik-muted">Katılımcı</div>
              <div className="mt-1 text-lg font-bold text-white">
                {market.traders.toLocaleString("tr-TR")}
              </div>
            </div>
            <div className="rounded-xl border border-ikonik-border bg-ikonik-card p-4">
              <div className="text-sm text-ikonik-muted">24s Değişim</div>
              <div
                className={`mt-1 text-lg font-bold ${market.change24h >= 0 ? "text-ikonik-green" : "text-ikonik-red"}`}
              >
                {market.change24h >= 0 ? "+" : ""}
                {market.change24h}%
              </div>
            </div>
          </div>

          <div className="mb-8 rounded-xl border border-ikonik-border bg-ikonik-card p-6">
            <h3 className="mb-4 text-lg font-semibold text-white">
              Fiyat Dağılımı
            </h3>
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-ikonik-green" />
                <span className="text-sm text-ikonik-muted">Evet</span>
                <span className="text-lg font-bold text-ikonik-green">
                  {yesPercent}%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-ikonik-red">
                  {noPercent}%
                </span>
                <span className="text-sm text-ikonik-muted">Hayır</span>
                <div className="h-3 w-3 rounded-full bg-ikonik-red" />
              </div>
            </div>
            <div className="h-4 overflow-hidden rounded-full bg-ikonik-dark">
              <div
                className="price-bar-yes h-full rounded-full transition-all"
                style={{ width: `${yesPercent}%` }}
              />
            </div>

            <div className="mt-8 h-48 rounded-lg border border-ikonik-border bg-ikonik-dark p-4">
              <div className="flex h-full flex-col items-center justify-center">
                <svg className="mb-2 h-8 w-8 text-ikonik-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
                <span className="text-sm text-ikonik-muted">
                  Fiyat grafiği yakında eklenecek
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-ikonik-border bg-ikonik-card p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">
                Yorumlar ({market.comments})
              </h3>
            </div>
            <div className="space-y-4">
              {[
                {
                  user: "AhmetK",
                  time: "2 saat once",
                  text: "Bu markette evet tarafı çok güçlü görünüyor. Veriler destekliyor.",
                  likes: 12,
                },
                {
                  user: "ZeynepD",
                  time: "5 saat once",
                  text: "Dikkatli olun, geçen hafta ani bir düşüş yaşandı.",
                  likes: 8,
                },
                {
                  user: "CanM",
                  time: "1 gün once",
                  text: "Uzun vadeli baktığımda bu market çok iyi fırsat sunuyor.",
                  likes: 23,
                },
              ].map((comment) => (
                <div
                  key={comment.user}
                  className="rounded-lg border border-ikonik-border bg-ikonik-dark p-4"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-ikonik-red/20 text-sm font-bold text-ikonik-red">
                        {comment.user[0]}
                      </div>
                      <span className="text-sm font-medium text-white">
                        {comment.user}
                      </span>
                    </div>
                    <span className="text-xs text-ikonik-muted">
                      {comment.time}
                    </span>
                  </div>
                  <p className="mb-2 text-sm text-ikonik-text">
                    {comment.text}
                  </p>
                  <button className="flex items-center gap-1 text-xs text-ikonik-muted hover:text-ikonik-red">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    {comment.likes}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-20">
            <TradePanel market={market} />

            <div className="mt-4 rounded-xl border border-ikonik-border bg-ikonik-card p-5">
              <h3 className="mb-3 text-sm font-semibold text-white">
                Market Bilgileri
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-ikonik-muted">Bitiş Tarihi</span>
                  <span className="text-white">
                    {endDate.toLocaleDateString("tr-TR")}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ikonik-muted">Kategori</span>
                  <Link
                    href={`/category/${market.category}`}
                    className="text-ikonik-red hover:underline"
                  >
                    {getCategoryLabel(market.category)}
                  </Link>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ikonik-muted">Kalan Süre</span>
                  <span className="text-white">{daysLeft} gün</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ikonik-muted">Çözüm Kaynağı</span>
                  <span className="text-white">Resmi Kaynaklar</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
