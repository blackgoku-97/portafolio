import Image from "next/image"
import Link from "next/link"

export const Hero = () => {
  return (
    <section
      id="home"
      className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col items-center justify-center px-4 pt-20 pb-12 text-center sm:py-16 md:flex-row md:gap-12 md:px-8 md:text-left"
    >
      <Image
        src="/perfil.jpg"
        alt="Ricardo Pérez"
        loading="eager"
        width={160}
        height={160}
        className="h-28 w-28 rounded-full border-4 border-indigo-500 shadow-lg sm:h-36 sm:w-36 md:h-48 md:w-48"
      />

      <div className="mt-8 w-full max-w-2xl md:mt-0 md:flex-1">
        <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-950/50 px-4 py-2 text-xs font-semibold text-emerald-100 sm:text-sm md:mx-0">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgb(52_211_153/70%)]" aria-hidden="true" />
          Disponible ahora · Primera oportunidad junior
        </p>

        <h1 className="animate-fade-down mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Desarrollador Web <span className="text-cyan-300">Junior</span>
        </h1>
        <p className="mt-2 text-base font-medium text-cyan-100 sm:text-lg">
          Ingeniero Informático <span className="text-cyan-300/70">·</span> React, TypeScript, Java y Spring Boot
        </p>

        <p className="mt-4 text-base leading-relaxed text-slate-200 sm:mt-5 sm:text-lg">
          Busco mi primera oportunidad laboral formal para aportar y crecer en un equipo.
          También estoy disponible para proyectos web pequeños.
        </p>

        <div className="mt-6 flex w-full flex-col justify-center gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-4 md:justify-start">
          <a
            href="/curriculum/pdf"
            download="Curriculum-Ricardo-Perez.pdf"
            className="btn-primary rounded-md px-5 py-3 text-center font-semibold"
          >
            Descargar mi CV
          </a>
          <Link href="/proyectos" className="btn-secondary rounded-md px-5 py-3 text-center font-semibold">
            Explorar proyectos
          </Link>
          <Link href="/contacto" className="rounded-md border border-cyan-100/25 px-5 py-3 text-center font-semibold text-white transition hover:border-cyan-200/60 hover:bg-cyan-200/10">
            Conversemos
          </Link>
        </div>
      </div>
    </section>
  )
}
