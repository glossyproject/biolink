"use client"
import { SiInstagram, SiYoutube } from "react-icons/si";
import localFont from 'next/font/local';
import { Chakra_Petch } from 'next/font/google';
import {
  ArrowRight,
  CalendarDays,
  CarFront,
  Image as ImageIcon,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Tag,
  ThumbsUp,
} from "lucide-react"

const monsterTruck = localFont({
  src: './fonts/monstertruck.ttf', // path relatif dari file page.tsx ke app/fonts
  display: 'swap',
})

const chakra = Chakra_Petch({
  weight: ['700'],
  subsets: ['latin'],
  style: ['italic'],
});

const services = [
  {
    icon: CarFront,
    title: "VARIASI MOBIL",
    description: "Customisasi mobil sesuai keinginan",
    sub: "aksesori & modifikasi",
  },
  {
    icon: Sparkles,
    title: "POLES &",
    title2: "CORRECTION",
    description: "Hilangkan baret halus,",
    sub: "kembali kinclong",
  },
  {
    icon: ShieldCheck,
    title: "COATING",
    description: "Perlindungan cat",
    sub: "tahan lama",
  },
  {
    icon: CarFront,
    title: "INTERIOR",
    title2: "DETAILING",
    description: "Bersih, wangi,",
    sub: "nyaman",
  },
]

const menus = [
  {
    icon: MessageCircle,
    title: "WHATSAPP",
    description: "Chat langsung dengan kami",
    href: "https://wa.me/6285215202324",
  },
  {
    icon: CalendarDays,
    title: "BOOKING SEKARANG",
    description: "Reservasi layanan",
    href: "#booking",
  },
  {
    icon: Tag,
    title: "PAKET & HARGA",
    description: "Lihat pilihan paket terbaik",
    href: "#paket",
  },
  {
    icon: MapPin,
    title: "LOKASI KAMI",
    description: "Temukan Glossy Auto",
    href: "https://share.google/IhjQizjSmEkLMuLrR",
  },
  {
    icon: ImageIcon,
    title: "GALERI HASIL",
    description: "Lihat hasil detailing terbaru",
    href: "#galeri",
  },
]

export default function Home() {
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: "Glossy Auto Pangkalan Bun",
    image: "https://glossyautogroup.com/images/glossyauto-logo.png",
    description:
      "Glossy Auto Pangkalan Bun adalah bengkel mobil, variasi mobil, salon mobil, detailing mobil, cuci mobil, repaint mobil, cat mobil, coating mobil, dan modifikasi mobil di Pangkalan Bun.",
    areaServed: "Pangkalan Bun, Kalimantan Tengah",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pangkalan Bun",
      addressRegion: "Kalimantan Tengah",
      addressCountry: "ID",
    },
    telephone: "+6285215202324",
    url: "https://glossyautogroup.com",
    sameAs: [
      "https://www.instagram.com/glossyauto/",
      "https://www.tiktok.com/@glossyauto",
      "https://www.youtube.com/@glossyautodetailing5257",
    ],
    priceRange: "$$",
    openingHours: "Mo-Sa 08:00-20:00",
  };

  return (
    // Pembungkus utama dibuat full-width tanpa border & tanpa rounded
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />
      <main className="relative min-h-screen w-full overflow-hidden bg-[#050708] text-white">

      {/* HERO BACKGROUND (Melebar Penuh Layar) */}
      <div className="absolute inset-x-0 top-0 h-[520px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/hero-car.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050708] via-[#050708]/75 to-[#050708]/10" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050708]/50 to-[#050708]" />
      </div>

      {/* CONTENT WRAPPER (Memberi margin aman di kanan-kiri) */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-8 sm:px-8 lg:px-12">

        {/* LOGO */}
        <div className="flex justify-center">
          <div className="flex h-[150px] w-[150px] items-center justify-center rounded-full border border-white/40 bg-black/70 p-5 shadow-[0_0_40px_rgba(255,255,255,0.08)]">
            <img
              src="/images/glossyauto-logo.png"
              alt="Glossy Auto"
              className="h-full w-full object-contain"
            />
          </div>
        </div>

        {/* BRAND */}
        <div className="mt-4 text-center">
        <h1 className={`${monsterTruck.className} text-2xl md:text-4xl tracking-wider`}>
         GLOSSY AUTO
        </h1>
          <p className="mt-1 text-[17px] font-medium tracking-[0.18em] text-white/80 sm:text-[22px]">
            Bengkel Mobil, Variasi Mobil, Detailing & Salon Mobil Pangkalan Bun
          </p>
          <p className="mx-auto mt-3 max-w-3xl text-sm leading-6 text-white/80 sm:text-base">
            Glossy Auto Pangkalan Bun adalah bengkel mobil, variasi mobil, detailing mobil, cuci mobil, repaint mobil, cat mobil, coating mobil, salon mobil, dan modifikasi mobil terpercaya di Pangkalan Bun untuk perawatan, estetika, dan performa kendaraan Anda.
          </p>

  
        </div>

        {/* SOCIAL */}
        <div className="mt-6 flex flex-wrap justify-center gap-4 sm:gap-6">
          <SocialButton href="https://www.instagram.com/glossyauto/" label="Instagram">
            <SiInstagram size={25} />
          </SocialButton>

          <SocialButton
            href="https://wa.me/6285215202324"
            label="WhatsApp"
          >
            <MessageCircle size={25} />
          </SocialButton>

          <SocialButton href="https://www.tiktok.com/@glossyauto" label="TikTok">
            <span className="text-[24px] font-bold">♪</span>
          </SocialButton>

          <SocialButton href="https://www.youtube.com/@glossyautodetailing5257" label="YouTube">
            <SiYoutube size={25} />
          </SocialButton>

          <SocialButton href="https://share.google/IhjQizjSmEkLMuLrR" label="Lokasi">
            <MapPin size={25} />
          </SocialButton>
        </div>

        {/* SECTION TITLE */}
        <SectionTitle>
          <Sparkles size={27} fill="white" />
          <span>LAYANAN KAMI</span>
        </SectionTitle>

        {/* SERVICES (Fleksibel: 2 Kolom di HP, 4 Kolom di Tablet/Desktop) */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-5">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <div
                key={service.title}
                className="flex min-h-[190px] flex-col items-center justify-center rounded-xl border border-white/20 bg-white/[0.025] px-4 py-6 text-center backdrop-blur-sm transition hover:border-white/40 hover:bg-white/[0.05]"
              >
                <Icon size={58} strokeWidth={1.5} />

                <h2 className="mt-4 text-[16px] font-bold leading-5 sm:text-[18px]">
                  {service.title}
                  {service.title2 && (
                    <>
                      <br />
                      {service.title2}
                    </>
                  )}
                </h2>

                <p className="mt-2 text-[14px] leading-5 text-white/85">
                  {service.description}
                  <br />
                  {service.sub}
                </p>
              </div>
            )
          })}
        </div>

        {/* MENU (1 Kolom di HP, 2 Kolom di Desktop) */}
        <div className="mt-6 flex flex-col gap-3">
          {menus.map((menu) => {
            const Icon = menu.icon

            return (
              <a
                key={menu.title}
                href={menu.href}
                className="group flex min-h-[82px] items-center rounded-xl border border-white/25 bg-white/[0.02] px-6 transition hover:border-white/50 hover:bg-white/[0.06]"
              >
                <Icon
                  size={38}
                  strokeWidth={1.5}
                  className="shrink-0"
                />

                <div className="ml-5">
                  <h3 className="text-[16px] font-semibold sm:text-[18px]">
                    {menu.title}
                  </h3>

                  <p className="mt-0.5 text-[14px] text-white/80">
                    {menu.description}
                  </p>
                </div>

                <ArrowRight
                  size={30}
                  strokeWidth={1.4}
                  className="ml-auto shrink-0 transition-transform group-hover:translate-x-1"
                />
              </a>
            )
          })}
        </div>

        {/* TRUST SECTION */}
        <div className="mt-8 rounded-xl border border-white/20 bg-white/[0.025] px-6 py-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/15">
            <TrustItem
              icon={<ShieldCheck size={38} strokeWidth={1.4} />}
              title="PROFESIONAL"
              description={
                <>
                  Dikerjakan oleh tenaga
                  <br />
                  berpengalaman
                </>
              }
            />

            <TrustItem
              icon={<Sparkles size={38} strokeWidth={1.4} />}
              title="PRODUK PREMIUM"
              description={
                <>
                  Menggunakan produk
                  <br />
                  berkualitas tinggi
                </>
              }
            />

            <TrustItem
              icon={<ThumbsUp size={38} strokeWidth={1.4} />}
              title="GARANSI"
              description={
                <>
                  Hasil memuaskan
                  <br />
                  atau kami perbaiki
                </>
              }
            />
          </div>
        </div>

        {/* FOOTER */}
        <footer className="mt-8 border-t border-white/15 pt-6 text-center">
          <p className="text-[14px] text-white/80">
            © 2026 GLOSSY AUTO
          </p>

          <p className="mt-1 text-[14px] text-white/80">
            Salon Mobil, Detailing & Variasi Mobil Pangkalan Bun
          </p>
        </footer>
      </div>
    </main>
    </>
  )
}

function SocialButton({
  href,
  children,
  label,
}: {
  href: string
  children: React.ReactNode
  label: string
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white transition hover:border-white/60 hover:bg-white/10 sm:h-16 sm:w-16"
    >
      {children}
    </a>
  )
}

function SectionTitle({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="my-8 flex items-center gap-5">
      <div className="h-px flex-1 bg-white/20" />

      <div className="flex items-center gap-3 text-[18px] font-semibold tracking-wide">
        {children}
      </div>

      <div className="h-px flex-1 bg-white/20" />
    </div>
  )
}

function TrustItem({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center px-2 text-center sm:flex-row sm:items-center sm:text-left sm:justify-center">
      <div className="shrink-0">{icon}</div>

      <div className="mt-3 sm:ml-4 sm:mt-0">
        <h4 className="text-[13px] font-bold tracking-wide sm:text-[14px]">
          {title}
        </h4>

        <p className="mt-1 text-[12px] leading-4 text-white/75">
          {description}
        </p>
      </div>
    </div>
  )
}