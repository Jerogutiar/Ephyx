"use client"

import { useState } from "react"
import { HelpCircle, MessageCircle, Book, Video, ChevronDown, ChevronUp, Mail, Phone, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HelpPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(0)

    const faqs = [
        {
            question: "¿Cómo me inscribo a un curso?",
            answer: "Para inscribirte a un curso, navega al catálogo de cursos, selecciona el curso que te interese y haz clic en el botón 'Inscribirme'. Una vez inscrito, podrás acceder a todo el contenido del curso."
        },
        {
            question: "¿Cómo obtengo mi certificado?",
            answer: "Los certificados se generan automáticamente cuando completas el 100% de las lecciones de un curso. Podrás descargarlo desde la sección 'Certificados' en tu panel de control."
        },
        {
            question: "¿Puedo acceder a los cursos desde el celular?",
            answer: "Sí, nuestra plataforma es completamente responsive y puedes acceder a todos los cursos desde cualquier dispositivo: computadora, tablet o celular."
        },
        {
            question: "¿Cuánto tiempo tengo acceso a los cursos?",
            answer: "Una vez inscrito, tienes acceso de por vida al curso. Puedes avanzar a tu propio ritmo y volver a revisar las lecciones cuando quieras."
        },
        {
            question: "¿Cómo funciona el sistema de puntos y niveles?",
            answer: "Ganas puntos al completar lecciones y cursos. A medida que acumulas puntos, subes de nivel y desbloqueas logros especiales. Es una forma divertida de seguir tu progreso."
        },
    ]

    const resources = [
        {
            title: "Guía de inicio",
            description: "Aprende a navegar la plataforma",
            icon: Book,
            color: "bg-[#6366F1]",
        },
        {
            title: "Video tutoriales",
            description: "Tutoriales paso a paso",
            icon: Video,
            color: "bg-[#2F81F7]",
        },
        {
            title: "Centro de ayuda",
            description: "Artículos y documentación",
            icon: HelpCircle,
            color: "bg-[#22C55E]",
        },
    ]

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-black mb-2">Centro de Ayuda</h1>
                <p className="text-gray-600">¿Tienes dudas? Estamos aquí para ayudarte</p>
            </div>

            {/* Quick Resources */}
            <div className="grid md:grid-cols-3 gap-4 mb-8">
                {resources.map((resource, index) => (
                    <button
                        key={index}
                        className="bg-white border-4 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] transition-all text-left"
                    >
                        <div className={`w-12 h-12 ${resource.color} border-2 border-black rounded-xl flex items-center justify-center text-white mb-3`}>
                            <resource.icon className="w-6 h-6" />
                        </div>
                        <h3 className="font-black mb-1">{resource.title}</h3>
                        <p className="text-sm text-gray-500">{resource.description}</p>
                    </button>
                ))}
            </div>

            {/* FAQs */}
            <div className="bg-white border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-8">
                <div className="flex items-center gap-3 mb-6">
                    <HelpCircle className="w-6 h-6" />
                    <h3 className="text-xl font-black">Preguntas frecuentes</h3>
                </div>

                <div className="space-y-3">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border-3 border-black rounded-xl overflow-hidden"
                        >
                            <button
                                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
                            >
                                <span className="font-bold text-left">{faq.question}</span>
                                {openFaq === index ? (
                                    <ChevronUp className="w-5 h-5 shrink-0" />
                                ) : (
                                    <ChevronDown className="w-5 h-5 shrink-0" />
                                )}
                            </button>
                            {openFaq === index && (
                                <div className="p-4 bg-white border-t-2 border-gray-200">
                                    <p className="text-gray-600">{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Contact */}
            <div className="bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] border-4 border-black rounded-3xl p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-white">
                <div className="flex items-center gap-3 mb-4">
                    <MessageCircle className="w-8 h-8" />
                    <h3 className="text-2xl font-black">¿Necesitas más ayuda?</h3>
                </div>
                <p className="text-white/80 mb-6">
                    Nuestro equipo de soporte está disponible para ayudarte con cualquier duda o problema.
                </p>

                <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-white/20 rounded-xl p-4 flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                            <Mail className="w-6 h-6 text-[#6366F1]" />
                        </div>
                        <div>
                            <p className="font-bold">Email</p>
                            <p className="text-sm text-white/80">soporte@ephyx.com</p>
                        </div>
                    </div>
                    <div className="bg-white/20 rounded-xl p-4 flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                            <Phone className="w-6 h-6 text-[#6366F1]" />
                        </div>
                        <div>
                            <p className="font-bold">WhatsApp</p>
                            <p className="text-sm text-white/80">+1 234 567 890</p>
                        </div>
                    </div>
                </div>

                <Button className="w-full mt-6 bg-white text-[#6366F1] border-3 border-black rounded-xl h-12 font-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)]">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Iniciar chat de soporte
                </Button>
            </div>
        </div>
    )
}
