"use client";

import Link from "next/link";
import { categories } from "@/lib/data";

export default function CategoryFilter({ active }: { active: string }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
      {categories.map((cat) => (
        <Link
          key={cat.slug}
          href={cat.slug === "all" ? "/" : `/category/${cat.slug}`}
          className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            active === cat.slug
              ? "bg-ikonik-red text-white"
              : "bg-ikonik-card text-ikonik-muted hover:bg-ikonik-border hover:text-white"
          }`}
        >
          <span>{cat.icon}</span>
          <span>{cat.name}</span>
          <span
            className={`rounded-full px-1.5 py-0.5 text-xs ${
              active === cat.slug
                ? "bg-white/20 text-white"
                : "bg-ikonik-dark text-ikonik-muted"
            }`}
          >
            {cat.count}
          </span>
        </Link>
      ))}
    </div>
  );
}
