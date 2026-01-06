import { FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function ExperienceSection() {
  const experiences = [
    {
      period: "Instructor Senior",
      title: "Carlos Martínez - React Expert",
      description:
        "Más de 10 años de experiencia en desarrollo frontend. Instructor certificado con +50,000 estudiantes.",
      icon: "/images/agency.png",
    },
    {
      period: "Instructor Principal",
      title: "Ana García - UI/UX Designer",
      description:
        "Diseñadora senior con experiencia en empresas Fortune 500. Especialista en Figma y sistemas de diseño.",
      icon: "/images/company.png",
    },
    {
      period: "Instructor Especialista",
      title: "Miguel Torres - Product Manager",
      description:
        "Ex-Product Manager en Google y Meta. Experto en metodologías ágiles y desarrollo de producto.",
      icon: "/images/busines.png",
    },
    {
      period: "Instructor Asociado",
      title: "Laura Sánchez - Data Scientist",
      description:
        "PhD en Machine Learning. Investigadora y consultora en inteligencia artificial aplicada.",
      icon: "/images/startup.png",
    },
  ]

  return (
    <section id="instructores" className="bg-black py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div className="text-white pt-0 md:pt-12 md:sticky md:top-12 self-start">
            <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold mb-6 md:mb-8 leading-[1.3]">
              Conoce a <span className="bg-[#6366F1] text-white px-3 py-1 inline-block">nuestros instructores</span>
            </h2>
            <p className="text-gray-400 mb-8 md:mb-10 leading-relaxed text-base md:text-lg">
              Profesionales con experiencia real en la industria, listos para compartir sus conocimientos contigo.
            </p>
            <Button className="bg-white text-black hover:bg-gray-100 hover:scale-105 hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] active:scale-95 transition-all duration-200 rounded-lg py-5 px-8 md:py-[22px] md:px-[62px] text-base md:text-lg font-semibold h-auto w-full sm:w-auto sm:min-w-[240px]">
              <FileText className="w-5 h-5" />
              Ver todos los instructores
            </Button>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div key={index} className="bg-white border-4 border-black rounded-3xl min-h-[220px] md:min-h-[240px] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all duration-200">
                <div className="flex items-center justify-between mb-4 md:mb-6 pt-6 md:pt-8 px-6 md:px-8">
                  <div className="text-base md:text-[22px] leading-tight md:leading-[34px] font-bold text-[#0B0B0B]">
                    {exp.period}
                  </div>
                  <div className="rounded-full border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <Image
                      src={exp.icon || "/placeholder.svg"}
                      alt={exp.title}
                      width={48}
                      height={48}
                      className="w-10 h-10 md:w-12 md:h-12 flex-shrink-0 rounded-full"
                    />
                  </div>
                </div>

                <div className="border-t-[3px] border-black mb-4 md:mb-6"></div>

                <div className="px-6 md:px-8 pb-6 md:pb-8">
                  <h3 className="text-xl md:text-[28px] leading-tight md:leading-[40px] font-bold text-[#0B0B0B] mb-2 md:mb-3">
                    {exp.title}
                  </h3>
                  <p className="text-[#393939] text-base md:text-[20px] leading-relaxed md:leading-[32px]">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
