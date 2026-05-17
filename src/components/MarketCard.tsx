import Link from "next/link";
import type { Market } from "@/lib/data";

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

function getCategoryIcon(cat: string) {
  const map: Record<string, string> = {
    kripto: "₿",
    spor: "⚽",
    siyaset: "🏛️",
    teknoloji: "💻",
    ekonomi: "📈",
    bilim: "🔬",
  };
  return map[cat] || "📊";
}

export default function MarketCard({ market }: { market: Market }) {
  const yesPercent = Math.round(market.yesPrice * 100);
  const noPercent = Math.round(market.noPrice * 100);

  return (
    <Link href={`/market/${market.id}`}>
      <div className="market-card group rounded-xl border border-ikonik-border bg-ikonik-card p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-lg">{getCategoryIcon(market.category)}</span>
            <span className="rounded-md bg-ikonik-dark px-2 py-0.5 text-xs font-medium text-ikonik-muted">
              {getCategoryLabel(market.category)}
            </span>
          </div>
          {market.trending && (
            <span className="flex items-center gap-1 rounded-full bg-ikonik-red/10 px-2 py-0.5 text-xs font-medium text-ikonik-red">
              <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
              </svg>
              Trend
            </span>
          )}
        </div>

        <h3 className="mb-4 text-base font-semibold leading-snug text-white group-hover:text-ikonik-red-light">
          {market.title}
        </h3>

        <div className="mb-3 flex gap-2">
          <div className="flex-1 rounded-lg bg-ikonik-green/10 p-3 text-center">
            <div className="text-xs font-medium text-ikonik-muted">Evet</div>
            <div className="mt-1 text-xl font-bold text-ikonik-green">
              {yesPercent}¢
            </div>
          </div>
          <div className="flex-1 rounded-lg bg-ikonik-red/10 p-3 text-center">
            <div className="text-xs font-medium text-ikonik-muted">Hayır</div>
            <div className="mt-1 text-xl font-bold text-ikonik-red">
              {noPercent}¢
            </div>
          </div>
        </div>

        <div className="mb-3 h-2 overflow-hidden rounded-full bg-ikonik-dark">
          <div
            className="price-bar-yes h-full rounded-full"
            style={{ width: `${yesPercent}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-xs text-ikonik-muted">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              {market.volume}
            </span>
            <span className="flex items-center gap-1">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {market.traders.toLocaleString("tr-TR")}
            </span>
          </div>
          <span
            className={`font-medium ${market.change24h >= 0 ? "text-ikonik-green" : "text-ikonik-red"}`}
          >
            {market.change24h >= 0 ? "+" : ""}
            {market.change24h}%
          </span>
        </div>
      </div>
    </Link>
  );
}
