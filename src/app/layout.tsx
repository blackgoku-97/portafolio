import "./globals.css"
import type { ReactNode } from "react"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Navbar, Footer } from "@/components"
import { personalInfo, contacto } from "@/data/curriculum"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata = {
  metadataBase: new URL("https://www.ricardoweb.cl"),
  title: {
    default: "Ricardo Pérez — Desarrollador Web Junior",
    template: "%s | Ricardo Pérez",
  },
  description: "Portafolio profesional de Ricardo Pérez, Ingeniero Informático abierto a oportunidades junior y proyectos web pequeños.",
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personalInfo.nombre,
  jobTitle: personalInfo.rol,
  url: `https://${personalInfo.web}`,
  email: contacto.find((c) => c.id === "email")?.href,
  sameAs: contacto.filter((c) => c.external).map((c) => c.href),
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="relative min-h-screen text-white font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        {/*
          Los componentes con Framer Motion arrancan con opacity:0 (vía estilo
          inline, para animar la entrada). Si el JS no llega a ejecutarse
          (deshabilitado, bloqueado, error de hidratación), ese contenido
          queda invisible para siempre. Con JS desactivado esta hoja SÍ se
          aplica y fuerza la visibilidad; con JS activo, <noscript> nunca se
          procesa, así que no afecta las animaciones normales.
        */}
        <noscript>
          <style>{`[style*="opacity:0;"] { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>

        {/* Fondo global moderno */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-br from-slate-950 via-blue-950 to-slate-950 animate-gradient-x"></div>
          <div className="portfolio-glow absolute inset-0"></div>
        </div>
        <div className="absolute inset-0 bg-slate-950/20"></div>

        {/* Layout global */}
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <main className="grow">{children}</main>
          <Footer />
        </div>
        <Analytics />
      </body>
    </html>
  )
}
