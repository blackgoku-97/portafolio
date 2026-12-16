"use client"
import Link from "next/link"
import { useState } from "react"
import { FaBars, FaTimes, FaTools, FaProjectDiagram, FaFileAlt, FaEnvelope } from "react-icons/fa"
import type { IconType } from "react-icons"

const NAV_LINKS: { href: string; label: string; icon: IconType }[] = [
  { href: "/habilidades", label: "Habilidades", icon: FaTools },
  { href: "/proyectos", label: "Proyectos", icon: FaProjectDiagram },
  { href: "/curriculum", label: "Currículum", icon: FaFileAlt },
  { href: "/contacto", label: "Contacto", icon: FaEnvelope },
]

export const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 z-50 flex w-full items-center justify-between border-b border-cyan-100/10 bg-slate-950/70 px-4 py-4 backdrop-blur-xl sm:px-8">
      <Link
        href="/"
        aria-label="Ir al inicio"
        className="text-xl font-bold tracking-wide transition hover:text-cyan-200"
      >
        Ricardo Pérez
      </Link>

      {/* Botón hamburguesa en móvil */}
      <button
        className="text-2xl text-cyan-200 md:hidden"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
      >
        {open ? <FaTimes /> : <FaBars />}
      </button>

      {/* Menú en desktop */}
      <ul className="hidden gap-6 text-sm font-medium md:flex">
        {NAV_LINKS.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <Link href={href} className="flex items-center gap-2 transition hover:text-cyan-200">
              <Icon aria-hidden="true" /> {label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Menú desplegable en móvil */}
      {open && (
        <ul
          id="mobile-navigation"
          className="absolute left-0 top-full flex w-full flex-col items-center gap-6 border-b border-cyan-100/10 bg-slate-950/95 py-6 text-sm font-medium shadow-xl shadow-black/30 backdrop-blur-xl md:hidden"
        >
          {NAV_LINKS.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 transition hover:text-cyan-200"
              >
                <Icon aria-hidden="true" /> {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
