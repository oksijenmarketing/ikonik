"use client";

import Link from "next/link";

const positions = [
  {
    id: "1",
    market: "Bitcoin 2025 sonuna kadar 150K doları geçer mi?",
    side: "Evet",
    shares: 150,
    avgPrice: 0.58,
    currentPrice: 0.62,
    invested: 87,
    currentValue: 93,
  },
  {
    id: "6",
    market: "İstanbul seçimlerinde mevcut başkan kazanır mı?",
    side: "Evet",
    shares: 200,
    avgPrice: 0.52,
    currentPrice: 0.55,
    invested: 104,
    currentValue: 110,
  },
  {
    id: "3",
    market: "Fed 2025'te faiz indirir mi?",
    side: "Evet",
    shares: 100,
    avgPrice: 0.72,
    currentPrice: 0.78,
    invested: 72,
    currentValue: 78,
  },
  {
    id: "5",
    market: "Apple Vision Pro 2 2025'te çıkar mı?",
    side: "Hayır",
    shares: 80,
    avgPrice: 0.65,
    currentPrice: 0.68,
    invested: 52,
    currentValue: 54.4,
  },
];

export default function PortfolioPage() {
  const totalInvested = positions.reduce((s, p) => s + p.invested, 0);
  const totalValue = positions.reduce((s, p) => s + p.currentValue, 0);
  const totalPnl = totalValue - totalInvested;
  const pnlPercent = ((totalPnl / totalInvested) * 100).toFixed(1);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="mb-8 text-3xl font-bold text-white">Portföyüm</h1>

      <div className="mb-8 grid gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-ikonik-border bg-ikonik-card p-5">
          <div className="text-sm text-ikonik-muted">Toplam Değer</div>
          <div className="mt-1 text-2xl font-bold text-white">
            ₺{totalValue.toFixed(2)}
          </div>
        </div>
        <div className="rounded-xl border border-ikonik-border bg-ikonik-card p-5">
          <div className="text-sm text-ikonik-muted">Yatırılan</div>
          <div className="mt-1 text-2xl font-bold text-white">
            ₺{totalInvested.toFixed(2)}
          </div>
        </div>
        <div className="rounded-xl border border-ikonik-border bg-ikonik-card p-5">
          <div className="text-sm text-ikonik-muted">Kar/Zarar</div>
          <div
            className={`mt-1 text-2xl font-bold ${totalPnl >= 0 ? "text-ikonik-green" : "text-ikonik-red"}`}
          >
            {totalPnl >= 0 ? "+" : ""}₺{totalPnl.toFixed(2)}
          </div>
        </div>
        <div className="rounded-xl border border-ikonik-border bg-ikonik-card p-5">
          <div className="text-sm text-ikonik-muted">Getiri</div>
          <div
            className={`mt-1 text-2xl font-bold ${totalPnl >= 0 ? "text-ikonik-green" : "text-ikonik-red"}`}
          >
            {totalPnl >= 0 ? "+" : ""}
            {pnlPercent}%
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-ikonik-border bg-ikonik-card">
        <div className="border-b border-ikonik-border px-5 py-4">
          <h2 className="text-lg font-semibold text-white">
            Açık Pozisyonlar ({positions.length})
          </h2>
        </div>

        <div className="hidden border-b border-ikonik-border px-5 py-3 sm:grid sm:grid-cols-6 sm:gap-4">
          <div className="col-span-2 text-xs font-medium text-ikonik-muted">
            Market
          </div>
          <div className="text-center text-xs font-medium text-ikonik-muted">
            Pozisyon
          </div>
          <div className="text-center text-xs font-medium text-ikonik-muted">
            Hisse
          </div>
          <div className="text-center text-xs font-medium text-ikonik-muted">
            Değer
          </div>
          <div className="text-right text-xs font-medium text-ikonik-muted">
            K/Z
          </div>
        </div>

        {positions.map((pos) => {
          const pnl = pos.currentValue - pos.invested;
          const pnlPct = ((pnl / pos.invested) * 100).toFixed(1);
          return (
            <Link
              key={pos.id}
              href={`/market/${pos.id}`}
              className="block border-b border-ikonik-border px-5 py-4 transition-colors last:border-0 hover:bg-ikonik-dark/50"
            >
              <div className="sm:grid sm:grid-cols-6 sm:items-center sm:gap-4">
                <div className="col-span-2 mb-2 sm:mb-0">
                  <div className="text-sm font-medium text-white">
                    {pos.market}
                  </div>
                </div>
                <div className="mb-2 text-center sm:mb-0">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                      pos.side === "Evet"
                        ? "bg-ikonik-green/10 text-ikonik-green"
                        : "bg-ikonik-red/10 text-ikonik-red"
                    }`}
                  >
                    {pos.side} @ {Math.round(pos.avgPrice * 100)}¢
                  </span>
                </div>
                <div className="mb-2 text-center text-sm text-white sm:mb-0">
                  {pos.shares}
                </div>
                <div className="mb-2 text-center text-sm font-medium text-white sm:mb-0">
                  ₺{pos.currentValue.toFixed(2)}
                </div>
                <div
                  className={`text-right text-sm font-bold ${pnl >= 0 ? "text-ikonik-green" : "text-ikonik-red"}`}
                >
                  {pnl >= 0 ? "+" : ""}₺{pnl.toFixed(2)} ({pnl >= 0 ? "+" : ""}
                  {pnlPct}%)
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 rounded-xl border border-ikonik-border bg-ikonik-card p-8 text-center">
        <h3 className="mb-2 text-lg font-semibold text-white">
          İşlem Geçmişi
        </h3>
        <p className="mb-4 text-sm text-ikonik-muted">
          Tamamlanan işlemleriniz burada görüntülenecek
        </p>
        <Link
          href="/"
          className="inline-block rounded-lg bg-ikonik-red px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ikonik-red-dark"
        >
          Yeni Market Keşfet
        </Link>
      </div>
    </div>
  );
}
