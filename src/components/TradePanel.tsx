"use client";

import { useState } from "react";
import type { Market } from "@/lib/data";

export default function TradePanel({ market }: { market: Market }) {
  const [side, setSide] = useState<"yes" | "no">("yes");
  const [amount, setAmount] = useState("");

  const price = side === "yes" ? market.yesPrice : market.noPrice;
  const shares = amount ? (parseFloat(amount) / price).toFixed(2) : "0";
  const potentialReturn = amount
    ? (parseFloat(amount) / price).toFixed(2)
    : "0";

  return (
    <div className="rounded-xl border border-ikonik-border bg-ikonik-card p-5">
      <h3 className="mb-4 text-lg font-semibold text-white">Pozisyon Al</h3>

      <div className="mb-4 grid grid-cols-2 gap-2">
        <button
          onClick={() => setSide("yes")}
          className={`rounded-lg py-3 text-sm font-semibold transition-colors ${
            side === "yes"
              ? "bg-ikonik-green text-white"
              : "bg-ikonik-dark text-ikonik-muted hover:text-white"
          }`}
        >
          Evet {Math.round(market.yesPrice * 100)}¢
        </button>
        <button
          onClick={() => setSide("no")}
          className={`rounded-lg py-3 text-sm font-semibold transition-colors ${
            side === "no"
              ? "bg-ikonik-red text-white"
              : "bg-ikonik-dark text-ikonik-muted hover:text-white"
          }`}
        >
          Hayır {Math.round(market.noPrice * 100)}¢
        </button>
      </div>

      <div className="mb-4">
        <label className="mb-1.5 block text-sm text-ikonik-muted">
          Miktar (₺)
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ikonik-muted">
            ₺
          </span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="h-12 w-full rounded-lg border border-ikonik-border bg-ikonik-dark pl-8 pr-4 text-lg text-white placeholder-ikonik-muted outline-none focus:border-ikonik-red"
          />
        </div>
        <div className="mt-2 flex gap-2">
          {["10", "50", "100", "500"].map((val) => (
            <button
              key={val}
              onClick={() => setAmount(val)}
              className="flex-1 rounded-md bg-ikonik-dark px-2 py-1.5 text-xs font-medium text-ikonik-muted transition-colors hover:bg-ikonik-border hover:text-white"
            >
              ₺{val}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4 space-y-2 rounded-lg bg-ikonik-dark p-3">
        <div className="flex justify-between text-sm">
          <span className="text-ikonik-muted">Fiyat</span>
          <span className="text-white">{Math.round(price * 100)}¢</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-ikonik-muted">Hisse Adedi</span>
          <span className="text-white">{shares}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-ikonik-muted">Potansiyel Kazanç</span>
          <span className="font-medium text-ikonik-green">₺{potentialReturn}</span>
        </div>
      </div>

      <button
        className={`w-full rounded-lg py-3.5 text-base font-semibold text-white transition-colors ${
          side === "yes"
            ? "bg-ikonik-green hover:bg-ikonik-green-dark"
            : "bg-ikonik-red hover:bg-ikonik-red-dark"
        }`}
      >
        {side === "yes" ? "Evet" : "Hayır"} Al
      </button>

      <p className="mt-3 text-center text-xs text-ikonik-muted">
        Doğru tahmin durumunda hisse başına ₺1 kazanırsınız
      </p>
    </div>
  );
}
