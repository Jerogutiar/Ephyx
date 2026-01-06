"use client"

import { Award, Download, ExternalLink, Lock, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function CertificatesPage() {
    const certificates = [
        {
            id: 1,
            course: "Desarrollo Web Moderno",
            issueDate: "15 de Diciembre, 2025",
            credentialId: "EX-DWM-2025-001",
            image: "/images/web-design.svg",
            bgColor: "bg-[#22C55E]",
            unlocked: true,
        },
    ]

    const lockedCertificates = [
        {
            course: "Curso Completo de React y Next.js",
            progress: 45,
            image: "/images/studio-workspace.svg",
            bgColor: "bg-[#6366F1]",
        },
        {
            course: "Masterclass de Diseño UI/UX",
            progress: 20,
            image: "/images/venture-workspace.svg",
            bgColor: "bg-[#2F81F7]",
        },
    ]

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-black mb-2">Certificados</h1>
                <p className="text-gray-600">Tus logros y credenciales verificables</p>
            </div>

            {/* Unlocked Certificates */}
            {certificates.length > 0 && (
                <div className="mb-10">
                    <h2 className="text-xl font-black mb-4 flex items-center gap-2">
                        <Award className="w-6 h-6 text-[#FFC224]" />
                        Certificados obtenidos
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {certificates.map((cert) => (
                            <div
                                key={cert.id}
                                className="bg-white border-4 border-black rounded-3xl overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
                            >
                                {/* Certificate Preview */}
                                <div className={`${cert.bgColor} relative h-40 border-b-4 border-black`}>
                                    <Image
                                        src={cert.image}
                                        alt={cert.course}
                                        fill
                                        className="object-cover opacity-50"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="bg-white/95 border-3 border-black rounded-2xl px-6 py-4 shadow-lg text-center">
                                            <Award className="w-10 h-10 text-[#FFC224] mx-auto mb-1" />
                                            <p className="font-black text-sm">CERTIFICADO</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Certificate Info */}
                                <div className="p-6">
                                    <h3 className="font-black text-lg mb-2">{cert.course}</h3>
                                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                                        <Calendar className="w-4 h-4" />
                                        {cert.issueDate}
                                    </div>
                                    <p className="text-xs text-gray-400 mb-4">
                                        ID: {cert.credentialId}
                                    </p>
                                    <div className="flex gap-3">
                                        <Button className="flex-1 bg-black text-white border-3 border-black rounded-xl font-bold">
                                            <Download className="w-4 h-4 mr-2" />
                                            Descargar
                                        </Button>
                                        <Button variant="outline" className="border-3 border-black rounded-xl font-bold">
                                            <ExternalLink className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Locked Certificates */}
            <div>
                <h2 className="text-xl font-black mb-4 flex items-center gap-2">
                    <Lock className="w-5 h-5 text-gray-400" />
                    Certificados pendientes
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {lockedCertificates.map((cert, index) => (
                        <div
                            key={index}
                            className="bg-gray-100 border-4 border-gray-300 rounded-3xl overflow-hidden opacity-75"
                        >
                            {/* Preview */}
                            <div className={`${cert.bgColor} relative h-32 border-b-4 border-gray-300 opacity-50`}>
                                <Image
                                    src={cert.image}
                                    alt={cert.course}
                                    fill
                                    className="object-cover grayscale"
                                />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                                    <div className="bg-white/90 rounded-full p-3">
                                        <Lock className="w-6 h-6 text-gray-500" />
                                    </div>
                                </div>
                            </div>

                            {/* Info */}
                            <div className="p-4">
                                <h3 className="font-bold text-sm mb-2 text-gray-700">{cert.course}</h3>
                                <div className="mb-2">
                                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                                        <span>Progreso</span>
                                        <span>{cert.progress}%</span>
                                    </div>
                                    <div className="h-2 bg-gray-300 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gray-500"
                                            style={{ width: `${cert.progress}%` }}
                                        />
                                    </div>
                                </div>
                                <p className="text-xs text-gray-500">
                                    Completa el curso para obtener tu certificado
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
