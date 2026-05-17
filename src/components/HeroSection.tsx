import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="hero-gradient relative overflow-hidden py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-ikonik-red/30 bg-ikonik-red/10 px-4 py-1.5">
            <span className="h-2 w-2 animate-pulse-red rounded-full bg-ikonik-red" />
            <span className="text-sm font-medium text-ikonik-red">
              Canlı Marketler
            </span>
          </div>

          <h1 className="animate-fade-in mb-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Geleceği{" "}
            <span className="bg-gradient-to-r from-ikonik-red to-ikonik-red-light bg-clip-text text-transparent">
              Tahmin Et
            </span>
            , Kazanmaya Başla
          </h1>

          <p className="animate-slide-up mb-8 max-w-xl text-lg text-ikonik-muted">
            Dünya genelindeki olayları tahmin et, pozisyon al ve doğru
            tahminlerinle kazan. Türkiye&apos;nin en büyük tahmin piyasası.
          </p>

          <div className="animate-slide-up flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="rounded-xl bg-ikonik-red px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-ikonik-red-dark"
            >
              Marketleri Keşfet
            </Link>
            <Link
              href="#"
              className="rounded-xl border border-ikonik-border px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-ikonik-card"
            >
              Nasıl Çalışır?
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-8 sm:gap-16">
            <div>
              <div className="text-2xl font-bold text-white sm:text-3xl">₺150M+</div>
              <div className="mt-1 text-sm text-ikonik-muted">İşlem Hacmi</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white sm:text-3xl">85K+</div>
              <div className="mt-1 text-sm text-ikonik-muted">Kullanıcı</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white sm:text-3xl">156</div>
              <div className="mt-1 text-sm text-ikonik-muted">Aktif Market</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
