"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { BookOpen, Clock, Users, Play, Star, TrendingUp, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import * as api from "@/lib/api"

interface Course {
    id: string
    title: string
    description: string | null
    imageUrl?: string | null
    category?: string | null
    instructor?: string | null
    duration?: string | null
    level?: string | null
    status: number
}

export default function DashboardPage() {
    const [featuredCourses, setFeaturedCourses] = useState<Course[]>([])
    const [allCourses, setAllCourses] = useState<Course[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        loadCourses()
    }, [])

    const loadCourses = async () => {
        try {
            const response = await api.searchCourses(undefined, 'Published', 1, 100)
            const courses = response.items || []

            // Featured courses are the first 3
            setFeaturedCourses(courses.slice(0, 3))
            setAllCourses(courses)
        } catch (error) {
            console.error('Error loading courses:', error)
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="font-bold text-lg">Cargando cursos...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-12">
            {/* Welcome Section */}
            <section className="bg-white border-4 border-black p-8 rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] border-3 border-black rounded-2xl flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                        <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black">¡Bienvenido a Ephyx!</h1>
                        <p className="text-gray-600 font-medium">Tu plataforma de aprendizaje profesional</p>
                    </div>
                </div>
                <p className="text-lg text-gray-700 font-medium">
                    Explora nuestros cursos diseñados por expertos de la industria. Transforma tu carrera con contenido de calidad.
                </p>
            </section>

            {/* Stats Section */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { icon: BookOpen, label: "Cursos Disponibles", value: allCourses.length.toString(), color: "from-blue-500 to-blue-600" },
                    { icon: TrendingUp, label: "Tu Progreso", value: "0%", color: "from-green-500 to-green-600" },
                    { icon: Star, label: "Cursos Completados", value: "0", color: "from-yellow-500 to-yellow-600" },
                ].map((stat, index) => (
                    <div key={index} className="bg-white border-3 border-black p-6 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                        <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} border-2 border-black rounded-xl flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}>
                            <stat.icon className="w-6 h-6 text-white" />
                        </div>
                        <p className="text-sm font-bold text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-3xl font-black">{stat.value}</p>
                    </div>
                ))}
            </section>

            {/* Featured Courses */}
            {featuredCourses.length > 0 && (
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <h2 className="text-2xl font-black">Cursos Destacados</h2>
                        <div className="flex-1 h-1 bg-black/20 rounded-full"></div>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {featuredCourses.map((course) => (
                            <Link
                                key={course.id}
                                href={`/dashboard/courses/${course.id}`}
                                className="group bg-white border-4 border-black rounded-2xl overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all duration-200"
                            >
                                <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600 border-b-4 border-black">
                                    {course.imageUrl ? (
                                        <Image
                                            src={course.imageUrl}
                                            alt={course.title}
                                            fill
                                            className="object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <BookOpen className="w-16 h-16 text-white/50" />
                                        </div>
                                    )}
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="px-3 py-1 bg-black text-white text-xs font-bold rounded-full">
                                            {course.category || 'General'}
                                        </span>
                                        <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-bold rounded-full border-2 border-black">
                                            {course.level || 'Todos los niveles'}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-black mb-2 group-hover:text-blue-600 transition-colors">
                                        {course.title}
                                    </h3>
                                    <p className="text-sm text-gray-600 font-medium mb-4 line-clamp-2">
                                        {course.description || 'Curso disponible en la plataforma'}
                                    </p>
                                    <div className="flex items-center justify-between text-sm">
                                        <div className="flex items-center gap-1 text-gray-600 font-medium">
                                            <Clock className="w-4 h-4" />
                                            {course.duration || 'A tu ritmo'}
                                        </div>
                                        <Button className="bg-black text-white border-2 border-black rounded-xl font-bold text-sm px-4 py-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-all">
                                            Ver Curso
                                        </Button>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* All Courses */}
            <section>
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <h2 className="text-2xl font-black">Todos los Cursos</h2>
                        <div className="flex-1 h-1 bg-black/20 rounded-full"></div>
                    </div>
                    <Link href="/dashboard/courses">
                        <Button className="bg-white border-3 border-black rounded-xl font-bold shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-all">
                            Ver Catálogo Completo
                        </Button>
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {allCourses.map((course) => (
                        <Link
                            key={course.id}
                            href={`/dashboard/courses/${course.id}`}
                            className="group bg-white border-3 border-black rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all duration-200"
                        >
                            <div className="flex items-start gap-4 mb-4">
                                <div className="w-20 h-20 relative rounded-xl overflow-hidden border-2 border-black flex-shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                                    {course.imageUrl ? (
                                        <Image
                                            src={course.imageUrl}
                                            alt={course.title}
                                            fill
                                            className="object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                                            <BookOpen className="w-8 h-8 text-gray-400" />
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-lg font-black mb-1 group-hover:text-blue-600 transition-colors line-clamp-2">
                                        {course.title}
                                    </h3>
                                    <p className="text-xs text-gray-600 font-medium">
                                        {course.instructor || 'Instructor Ephyx'}
                                    </p>
                                </div>
                            </div>
                            {course.description && (
                                <p className="text-sm text-gray-600 font-medium mb-4 line-clamp-2">
                                    {course.description}
                                </p>
                            )}
                            <div className="flex items-center gap-2">
                                <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-bold rounded-lg border-2 border-black">
                                    {course.category || 'General'}
                                </span>
                                {course.duration && (
                                    <div className="flex items-center gap-1 text-xs text-gray-500 font-medium">
                                        <Clock className="w-3 h-3" />
                                        {course.duration}
                                    </div>
                                )}
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Quick Actions */}
            <section className="bg-gradient-to-r from-blue-50 to-purple-50 border-3 border-black p-8 rounded-3xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                <h2 className="text-2xl font-black mb-6">Acciones Rápidas</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Link href="/dashboard/courses">
                        <Button className="w-full bg-white text-black border-3 border-black rounded-xl font-bold py-6 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-all">
                            <BookOpen className="w-5 h-5 mr-2" />
                            Explorar Catálogo
                        </Button>
                    </Link>
                    <Link href="/dashboard/my-courses">
                        <Button className="w-full bg-white text-black border-3 border-black rounded-xl font-bold py-6 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-all">
                            <Play className="w-5 h-5 mr-2" />
                            Mis Cursos
                        </Button>
                    </Link>
                    <Link href="/dashboard/progress">
                        <Button className="w-full bg-white text-black border-3 border-black rounded-xl font-bold py-6 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-all">
                            <TrendingUp className="w-5 h-5 mr-2" />
                            Ver Progreso
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    )
}
