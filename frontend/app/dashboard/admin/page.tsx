"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Shield, BookOpen, Users, FileEdit, Eye, PlusCircle, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import * as api from "@/lib/api"

export default function AdminDashboardPage() {
    const router = useRouter()
    const [stats, setStats] = useState({
        totalCourses: 0,
        publishedCourses: 0,
        draftCourses: 0,
        totalLessons: 0
    })
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const isAdmin = localStorage.getItem("isAdmin") === "true" || localStorage.getItem("userEmail") === "admin@ephyx.com"
        if (!isAdmin) {
            router.push("/dashboard")
            return
        }

        loadStats()
    }, [router])

    const loadStats = async () => {
        try {
            const result = await api.searchCourses(undefined, undefined, 1, 100)
            const publishedCount = result.items.filter(c => c.status === 1).length
            const draftCount = result.items.filter(c => c.status === 0).length
            const lessonsCount = result.items.reduce((acc, c) => acc + c.totalLessons, 0)

            setStats({
                totalCourses: result.totalCount,
                publishedCourses: publishedCount,
                draftCourses: draftCount,
                totalLessons: lessonsCount
            })
        } catch (error) {
            console.error("Error loading stats:", error)
        } finally {
            setLoading(false)
        }
    }

    const statCards = [
        { label: "Total Cursos", value: stats.totalCourses, icon: BookOpen, color: "bg-[#6366F1]" },
        { label: "Publicados", value: stats.publishedCourses, icon: Eye, color: "bg-[#22C55E]" },
        { label: "Borradores", value: stats.draftCourses, icon: FileEdit, color: "bg-[#F59E0B]" },
        { label: "Total Lecciones", value: stats.totalLessons, icon: BarChart3, color: "bg-[#EC4899]" },
    ]

    return (
        <div>
            {/* Header */}
            <div className="bg-gradient-to-r from-[#FF6B6B] to-[#FF8E53] border-4 border-black rounded-3xl p-6 mb-8 text-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center gap-4 mb-3">
                    <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center border-2 border-white/30">
                        <Shield className="w-7 h-7" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black">Panel de Administración</h1>
                        <p className="text-white/80">Gestiona cursos, lecciones y contenido de la plataforma</p>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {statCards.map((stat, index) => (
                    <div key={index} className="bg-white border-4 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                        <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center text-white mb-3 border-2 border-black`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <p className="text-3xl font-black">{loading ? "-" : stat.value}</p>
                        <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="bg-white border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                <h2 className="text-xl font-black mb-6 flex items-center gap-2">
                    <PlusCircle className="w-6 h-6" />
                    Acciones Rápidas
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Link href="/dashboard/admin/courses">
                        <div className="p-5 border-3 border-black rounded-2xl hover:bg-gray-50 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer">
                            <BookOpen className="w-10 h-10 text-[#6366F1] mb-3" />
                            <h3 className="font-black mb-1">Gestionar Cursos</h3>
                            <p className="text-sm text-gray-500">Ver, crear, editar y eliminar cursos</p>
                        </div>
                    </Link>

                    <Link href="/dashboard/admin/courses/new">
                        <div className="p-5 border-3 border-black rounded-2xl hover:bg-gray-50 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer">
                            <PlusCircle className="w-10 h-10 text-[#22C55E] mb-3" />
                            <h3 className="font-black mb-1">Crear Nuevo Curso</h3>
                            <p className="text-sm text-gray-500">Añadir un nuevo curso a la plataforma</p>
                        </div>
                    </Link>

                    <Link href="/dashboard/courses">
                        <div className="p-5 border-3 border-black rounded-2xl hover:bg-gray-50 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer">
                            <Eye className="w-10 h-10 text-[#2F81F7] mb-3" />
                            <h3 className="font-black mb-1">Vista Estudiante</h3>
                            <p className="text-sm text-gray-500">Ver cómo ven los estudiantes la plataforma</p>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    )
}
