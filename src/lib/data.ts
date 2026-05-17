export interface Market {
  id: string;
  title: string;
  description: string;
  category: string;
  yesPrice: number;
  noPrice: number;
  volume: string;
  liquidity: string;
  endDate: string;
  image: string;
  trending: boolean;
  change24h: number;
  traders: number;
  comments: number;
}

export interface Category {
  name: string;
  slug: string;
  icon: string;
  count: number;
}

export const categories: Category[] = [
  { name: "Tümü", slug: "all", icon: "🔥", count: 156 },
  { name: "Siyaset", slug: "siyaset", icon: "🏛️", count: 42 },
  { name: "Kripto", slug: "kripto", icon: "₿", count: 35 },
  { name: "Spor", slug: "spor", icon: "⚽", count: 28 },
  { name: "Teknoloji", slug: "teknoloji", icon: "💻", count: 22 },
  { name: "Ekonomi", slug: "ekonomi", icon: "📈", count: 18 },
  { name: "Bilim", slug: "bilim", icon: "🔬", count: 11 },
];

export const markets: Market[] = [
  {
    id: "1",
    title: "Bitcoin 2025 sonuna kadar 150K doları geçer mi?",
    description:
      "Bu market Bitcoin'in 31 Aralık 2025 23:59 UTC itibarıyla 150,000 USD veya üzerine çıkıp çıkmayacağını tahmin eder.",
    category: "kripto",
    yesPrice: 0.62,
    noPrice: 0.38,
    volume: "₺12.5M",
    liquidity: "₺3.2M",
    endDate: "2025-12-31",
    image: "/markets/bitcoin.svg",
    trending: true,
    change24h: 5.2,
    traders: 8420,
    comments: 342,
  },
  {
    id: "2",
    title: "Türkiye 2026 Dünya Kupası'na katılır mı?",
    description:
      "Türkiye Milli Takımı'nın 2026 FIFA Dünya Kupası'na katılmaya hak kazanıp kazanamayacağını tahmin eder.",
    category: "spor",
    yesPrice: 0.45,
    noPrice: 0.55,
    volume: "₺8.3M",
    liquidity: "₺2.1M",
    endDate: "2025-11-20",
    image: "/markets/football.svg",
    trending: true,
    change24h: -2.1,
    traders: 5630,
    comments: 891,
  },
  {
    id: "3",
    title: "Fed 2025'te faiz indirir mi?",
    description:
      "ABD Merkez Bankası'nın (Fed) 2025 yılı içinde en az bir kez faiz indirimi yapıp yapmayacağını tahmin eder.",
    category: "ekonomi",
    yesPrice: 0.78,
    noPrice: 0.22,
    volume: "₺15.7M",
    liquidity: "₺4.8M",
    endDate: "2025-12-31",
    image: "/markets/fed.svg",
    trending: true,
    change24h: 1.8,
    traders: 12300,
    comments: 567,
  },
  {
    id: "4",
    title: "Ethereum ETF 2025'te onaylanır mı?",
    description:
      "SEC'in 2025 yılı sonuna kadar bir spot Ethereum ETF'ini onaylayıp onaylamayacağını tahmin eder.",
    category: "kripto",
    yesPrice: 0.85,
    noPrice: 0.15,
    volume: "₺9.1M",
    liquidity: "₺2.7M",
    endDate: "2025-12-31",
    image: "/markets/ethereum.svg",
    trending: false,
    change24h: 3.4,
    traders: 6780,
    comments: 234,
  },
  {
    id: "5",
    title: "Apple Vision Pro 2 2025'te çıkar mı?",
    description:
      "Apple'ın Vision Pro'nun ikinci neslini 2025 yılı içinde piyasaya sürüp sürmeyeceğini tahmin eder.",
    category: "teknoloji",
    yesPrice: 0.32,
    noPrice: 0.68,
    volume: "₺4.2M",
    liquidity: "₺1.1M",
    endDate: "2025-12-31",
    image: "/markets/apple.svg",
    trending: false,
    change24h: -0.5,
    traders: 3210,
    comments: 156,
  },
  {
    id: "6",
    title: "İstanbul seçimlerinde mevcut başkan kazanır mı?",
    description:
      "Bir sonraki İstanbul Büyükşehir Belediye seçimlerinde mevcut başkanın yeniden seçilip seçilmeyeceğini tahmin eder.",
    category: "siyaset",
    yesPrice: 0.55,
    noPrice: 0.45,
    volume: "₺22.1M",
    liquidity: "₺6.3M",
    endDate: "2025-06-30",
    image: "/markets/istanbul.svg",
    trending: true,
    change24h: 7.3,
    traders: 15400,
    comments: 1203,
  },
  {
    id: "7",
    title: "SpaceX Mars'a 2026'da görev gönderir mi?",
    description:
      "SpaceX'in 2026 yılı sonuna kadar Mars'a bir görev gönderip göndermeyeceğini tahmin eder.",
    category: "bilim",
    yesPrice: 0.18,
    noPrice: 0.82,
    volume: "₺6.8M",
    liquidity: "₺1.9M",
    endDate: "2026-12-31",
    image: "/markets/spacex.svg",
    trending: false,
    change24h: 0.3,
    traders: 4560,
    comments: 289,
  },
  {
    id: "8",
    title: "Galatasaray Şampiyonlar Ligi çeyrek finaline kalır mı?",
    description:
      "Galatasaray'ın 2025-2026 UEFA Şampiyonlar Ligi sezonunda çeyrek finale kalıp kalamayacağını tahmin eder.",
    category: "spor",
    yesPrice: 0.28,
    noPrice: 0.72,
    volume: "₺11.4M",
    liquidity: "₺3.5M",
    endDate: "2026-03-15",
    image: "/markets/gs.svg",
    trending: true,
    change24h: -1.2,
    traders: 9870,
    comments: 678,
  },
  {
    id: "9",
    title: "Dolar/TL 2025 sonunda 40 TL'nin üstünde olur mu?",
    description:
      "USD/TRY döviz kurunun 31 Aralık 2025 itibarıyla 40.00 veya üzerinde olup olmayacağını tahmin eder.",
    category: "ekonomi",
    yesPrice: 0.71,
    noPrice: 0.29,
    volume: "₺18.9M",
    liquidity: "₺5.4M",
    endDate: "2025-12-31",
    image: "/markets/usdtry.svg",
    trending: true,
    change24h: 2.6,
    traders: 11200,
    comments: 445,
  },
  {
    id: "10",
    title: "AGI 2030'dan önce gerçekleşir mi?",
    description:
      "Yapay genel zekanın (AGI) 2030 yılından önce gerçekleşip gerçekleşmeyeceğini tahmin eder. Çözüm büyük AI laboratuvarlarının uzlaşısına göre belirlenir.",
    category: "teknoloji",
    yesPrice: 0.41,
    noPrice: 0.59,
    volume: "₺7.6M",
    liquidity: "₺2.3M",
    endDate: "2029-12-31",
    image: "/markets/ai.svg",
    trending: false,
    change24h: 4.1,
    traders: 7890,
    comments: 512,
  },
  {
    id: "11",
    title: "Türkiye AB'ye katılım müzakerelerini yeniden başlatır mı?",
    description:
      "Türkiye'nin 2026 yılı sonuna kadar AB ile katılım müzakerelerini resmi olarak yeniden başlatıp başlatmayacağını tahmin eder.",
    category: "siyaset",
    yesPrice: 0.12,
    noPrice: 0.88,
    volume: "₺3.4M",
    liquidity: "₺0.8M",
    endDate: "2026-12-31",
    image: "/markets/eu.svg",
    trending: false,
    change24h: -0.8,
    traders: 2340,
    comments: 167,
  },
  {
    id: "12",
    title: "Solana 2025'te Ethereum'u piyasa değerinde geçer mi?",
    description:
      "Solana'nın toplam piyasa değerinin 2025 yılı içinde herhangi bir zamanda Ethereum'u geçip geçmeyeceğini tahmin eder.",
    category: "kripto",
    yesPrice: 0.15,
    noPrice: 0.85,
    volume: "₺5.9M",
    liquidity: "₺1.6M",
    endDate: "2025-12-31",
    image: "/markets/solana.svg",
    trending: false,
    change24h: -3.2,
    traders: 4120,
    comments: 198,
  },
];

export function getMarketById(id: string): Market | undefined {
  return markets.find((m) => m.id === id);
}

export function getMarketsByCategory(slug: string): Market[] {
  if (slug === "all") return markets;
  return markets.filter((m) => m.category === slug);
}

export function getTrendingMarkets(): Market[] {
  return markets.filter((m) => m.trending);
}
