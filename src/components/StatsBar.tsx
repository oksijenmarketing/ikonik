export default function StatsBar() {
  const stats = [
    { label: "BTC/USD", value: "$104,250", change: "+2.3%" },
    { label: "ETH/USD", value: "$3,890", change: "+1.8%" },
    { label: "USD/TRY", value: "₺38.45", change: "+0.4%" },
    { label: "Aktif Market", value: "156", change: "" },
    { label: "24s Hacim", value: "₺4.2M", change: "+12%" },
  ];

  return (
    <div className="border-b border-ikonik-border bg-ikonik-dark/50">
      <div className="mx-auto max-w-7xl overflow-x-auto">
        <div className="flex items-center gap-6 px-4 py-2 sm:px-6">
          {stats.map((s) => (
            <div key={s.label} className="flex shrink-0 items-center gap-2 text-xs">
              <span className="text-ikonik-muted">{s.label}</span>
              <span className="font-medium text-white">{s.value}</span>
              {s.change && (
                <span
                  className={`font-medium ${s.change.startsWith("+") ? "text-ikonik-green" : "text-ikonik-red"}`}
                >
                  {s.change}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
