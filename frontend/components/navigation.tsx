"use client"

import Link from "next/link"
import { LogIn } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navigation() {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault()
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      // Update URL without adding to history
      window.history.replaceState(null, '', `/#${sectionId}`)
    }
  }

  return (
    <div className="container mx-auto px-4 pt-8 pb-4">
      <nav className="flex items-center justify-between bg-white border-4 border-black rounded-xl px-5 py-3 max-w-2xl mx-auto shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center flex-shrink-0">
          <div className="w-6 h-6 bg-white rounded-full"></div>
        </div>

        <div className="hidden md:flex items-center gap-6 flex-1 justify-center">
          <a
            href="#inicio"
            onClick={(e) => scrollToSection(e, 'inicio')}
            className="text-[18px] font-bold leading-[20px] hover:opacity-70 hover:scale-105 transition-all duration-200 cursor-pointer"
          >
            Inicio
          </a>
          <a
            href="#nosotros"
            onClick={(e) => scrollToSection(e, 'nosotros')}
            className="text-[18px] font-bold leading-[20px] hover:opacity-70 hover:scale-105 transition-all duration-200 cursor-pointer"
          >
            Nosotros
          </a>
          <a
            href="#cursos"
            onClick={(e) => scrollToSection(e, 'cursos')}
            className="text-[18px] font-bold leading-[20px] hover:opacity-70 hover:scale-105 transition-all duration-200 cursor-pointer"
          >
            Cursos
          </a>
          <a
            href="#instructores"
            onClick={(e) => scrollToSection(e, 'instructores')}
            className="text-[18px] font-bold leading-[20px] hover:opacity-70 hover:scale-105 transition-all duration-200 cursor-pointer"
          >
            Instructores
          </a>
        </div>

        <Link href="/login">
          <Button className="bg-black text-white hover:bg-black/80 hover:scale-105 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] active:scale-95 active:shadow-none rounded-sm px-5 h-12 min-w-[48px] flex-shrink-0 transition-all duration-200">
            <LogIn className="w-6 h-6 mr-2" strokeWidth={2.5} />
            <span className="hidden sm:inline font-semibold">Ingresar</span>
          </Button>
        </Link>
      </nav>
    </div>
  )
}
