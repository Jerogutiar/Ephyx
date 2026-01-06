"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, BookOpen, Clock, User, Play, Check, ChevronRight, GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import * as api from "@/lib/api"

interface Lesson {
    id: string
    title: string
    duration?: string
    content?: string
    content: string | null
    duration: string | null
    order: number
}

interface Course {
    id: string
    title: string
    description: string | null
    imageUrl: string | null
    category: string | null
    instructor: string | null
    duration: string | null
    level: string | null
    status: number
}

export default function CourseDetailPage() {
    const params = useParams()
    const router = useRouter()
    const [course, setCourse] = useState<Course | null>(null)
    const [lessons, setLessons] = useState<Lesson[]>([])
    const [loading, setLoading] = useState(true)
    const [enrolled, setEnrolled] = useState(false)

    useEffect(() => {
        if (params.id) {
            loadCourseData(params.id as string)
        }
    }, [params.id])

    const loadCourseData = async (courseId: string) => {
        try {
            const [courseData, lessonsData] = await Promise.all([
                api.getCourse(courseId),
                api.getLessons(courseId)
            ])

            setCourse(courseData)
            setLessons(lessonsData.sort((a, b) => a.order - b.order))
        } catch (error) {
            console.error('Error loading course:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleEnroll = () => {
        setEnrolled(true)
        // TODO: Call enrollment API when implemented
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="font-bold text-lg">Cargando curso...</p>
                </div>
            </div>
        )
    }

    if (!course) {
        return (
            <div className="text-center py-12">
                <div className="w-20 h-20 bg-gray-100 border-3 border-black rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-10 h-10 text-gray-400" />
                </div>
                <h2 className="text-2xl font-black mb-2">Curso no encontrado</h2>
                <p className="text-gray-600 mb-6">El curso que buscas no está disponible</p>
                <Link href="/dashboard/courses">
                    <Button className="border-3 border-black rounded-xl font-bold">
                        Volver al catálogo
                    </Button>
                </Link>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <Link href="/dashboard/courses">
                    <Button variant="outline" className="border-3 border-black rounded-xl hover:bg-gray-100">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-black">{course.title}</h1>
                    <p className="text-gray-600 font-medium">{course.category || 'Curso'}</p>
                </div>
            </div>

            {/* Course Hero */}
            <div className="bg-white border-4 border-black rounded-3xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div className="grid lg:grid-cols-2 gap-8 p-8">
                    {/* Left side - Course info */}
                    <div>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {course.category && (
                                <span className="px-3 py-1 bg-black text-white text-sm font-bold rounded-full">
                                    {course.category}
                                </span>
                            )}
                            {course.level && (
                                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-bold rounded-full border-2 border-black">
                                    {course.level}
                                </span>
                            )}
                        </div>

                        {course.description && (
                            <p className="text-lg text-gray-700 font-medium mb-6">
                                {course.description}
                            </p>
                        )}

                        <div className="grid grid-cols-2 gap-4 mb-6">
                            {course.duration && (
                                <div className="flex items-center gap-2">
                                    <div className="w-10 h-10 bg-blue-100 border-2 border-black rounded-xl flex items-center justify-center">
                                        <Clock className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 font-medium">Duración</p>
                                        <p className="font-bold">{course.duration}</p>
                                    </div>
                                </div>
                            )}
                            <div className="flex items-center gap-2">
                                <div className="w-10 h-10 bg-purple-100 border-2 border-black rounded-xl flex items-center justify-center">
                                    <BookOpen className="w-5 h-5 text-purple-600" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 font-medium">Lecciones</p>
                                    <p className="font-bold">{lessons.length}</p>
                                </div>
                            </div>
                        </div>

                        {course.instructor && (
                            <div className="bg-gray-50 border-2 border-black rounded-2xl p-4 mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 border-2 border-black rounded-full flex items-center justify-center">
                                        <User className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 font-medium">Instructor</p>
                                        <p className="font-bold">{course.instructor}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        <Button
                            onClick={handleEnroll}
                            disabled={enrolled}
                            className={`w-full ${enrolled ? 'bg-green-500 hover:bg-green-600' : 'bg-black hover:bg-gray-800'} text-white border-3 border-black rounded-xl font-bold text-lg py-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-all`}
                        >
                            {enrolled ? (
                                <>
                                    <Check className="w-5 h-5 mr-2" />
                                    Inscrito
                                </>
                            ) : (
                                <>
                                    <GraduationCap className="w-5 h-5 mr-2" />
                                    Inscribirse Ahora
                                </>
                            )}
                        </Button>
                    </div>

                    {/* Right side - Course image */}
                    <div className="relative h-80 bg-gradient-to-br from-blue-500 to-purple-600 border-4 border-black rounded-2xl overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                        {course.imageUrl ? (
                            <Image
                                src={course.imageUrl}
                                alt={course.title}
                                fill
                                className="object-cover"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center">
                                <BookOpen className="w-24 h-24 text-white/50" />
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Course Content */}
            <div className="bg-white border-4 border-black rounded-3xl p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center gap-3 mb-6">
                    <h2 className="text-2xl font-black">Contenido del Curso</h2>
                    <div className="flex-1 h-1 bg-black/20 rounded-full"></div>
                </div>

                {lessons.length === 0 ? (
                    <div className="text-center py-8">
                        <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-gray-500 font-medium">No hay lecciones disponibles aún</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {lessons.map((lesson, index) => (
                            <div
                                key={lesson.id}
                                className="group bg-gray-50 hover:bg-gray-100 border-3 border-black rounded-2xl p-4 transition-all duration-200 cursor-pointer"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4 flex-1">
                                        <div className="w-12 h-12 bg-white border-2 border-black rounded-xl flex items-center justify-center font-black text-lg flex-shrink-0">
                                            {index + 1}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-bold text-lg mb-1 group-hover:text-blue-600 transition-colors">
                                                {lesson.title}
                                            </h3>
                                            {lesson.content && (
                                                <p className="text-sm text-gray-600 line-clamp-2">
                                                    {lesson.content}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 flex-shrink-0">
                                        {lesson.duration && (
                                            <div className="flex items-center gap-1 text-sm text-gray-500">
                                                <Clock className="w-4 h-4" />
                                                <span>{lesson.duration}</span>
                                            </div>
                                        )}
                                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-black transition-colors" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Start Learning CTA */}
            {enrolled && lessons.length > 0 && (
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-4 border-black rounded-3xl p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-center">
                    <h3 className="text-2xl font-black mb-3">¡Comienza a Aprender! 🚀</h3>
                    <p className="text-gray-600 font-medium mb-6">
                        Estás inscrito en este curso. Empieza con la primera lección.
                    </p>
                    <Button className="bg-black text-white border-3 border-black rounded-xl font-bold text-lg px-8 py-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-all">
                        <Play className="w-5 h-5 mr-2" />
                        Iniciar Primera Lección
                    </Button>
                </div>
            )}
        </div>
    )
}
