"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Clock, Play, ArrowRight, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"

// Simulated enrolled courses for demo
const SAMPLE_COURSES = [
    {
        id: "42e9746c-9813-4f21-83a2-56b747302804",
        title: "Curso Completo de React y Next.js",
        category: "Desarrollo Web",
        image: "/images/studio-workspace.svg",
        bgColor: "bg-[#6366F1]",
        progress: 45,
        totalLessons: 6,
        completedLessons: 3,
        lastAccessed: "Hace 2 horas",
    },
    {
        id: "8345cde1-70b6-488c-a865-de3bdbf7b550",
        title: "Masterclass de Diseño UI/UX",
        category: "Diseño UI/UX",
        image: "/images/venture-workspace.svg",
        bgColor: "bg-[#2F81F7]",
        progress: 20,
        totalLessons: 5,
        completedLessons: 1,
        lastAccessed: "Hace 1 día",
    },
    {
        id: "d5b15ff1-561d-4cfb-b765-001fac60166f",
        title: "Desarrollo Web Moderno",
        category: "Desarrollo Web",
        image: "/images/web-design.svg",
        bgColor: "bg-[#22C55E]",
        progress: 0,
        totalLessons: 5,
        completedLessons: 0,
        lastAccessed: "No iniciado",
    },
    {
        id: "e6f6b548-dac0-410f-a14e-17dabecdd56e",
        title: "Diseño de Producto Digital",
        category: "Diseño de Producto",
        image: "/images/product-design.svg",
        bgColor: "bg-[#F59E0B]",
        progress: 10,
        totalLessons: 4,
        completedLessons: 1,
        lastAccessed: "Hace 3 días",
    }
]

export default function MyCoursesPage() {
    const [courses, setCourses] = useState<any[]>([])

    useEffect(() => {
        // Check enrolled courses from localStorage
        const enrolled = localStorage.getItem("enrolled_courses")
        if (enrolled) {
            try {
                const enrolledIds = JSON.parse(enrolled)
                // Filter sample courses if ID matches, or just show samples if enrolled matches nothing?
                // For demo purposes, we'll combine simulation logic:
                // If user enrolled in real courses, ideally we fetch them.
                // But without full API fetch logic here yet for "My Courses" (it was just ID check),
                // we will stick to showing the samples as "Example" filler if nothing found, or mix them.
                // The user specifically asked to "put example courses to fill".
                // So let's just show samples if the processed list is empty, OR just always show samples 
                // mixed with real ones if we had real ones? 
                // Let's stick to: if no real enrollments found in SAMPLE list, show ALL SAMPLES.
                const filtered = SAMPLE_COURSES.filter(c => enrolledIds.includes(c.id))
                setCourses(filtered.length > 0 ? filtered : SAMPLE_COURSES)
            } catch (e) {
                setCourses(SAMPLE_COURSES)
            }
        } else {
            // Show sample courses
            setCourses(SAMPLE_COURSES)
        }
    }, [])

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-black mb-2">Mis Cursos</h1>
                <p className="text-gray-600">Continúa donde lo dejaste</p>
            </div>

            {courses.length === 0 ? (
                <div className="bg-white border-4 border-black rounded-3xl p-12 text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                    <BookOpen className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                    <h3 className="text-xl font-black mb-2">No tienes cursos inscritos</h3>
                    <p className="text-gray-500 mb-6">Explora nuestro catálogo y comienza tu aprendizaje</p>
                    <Link href="/dashboard/courses">
                        <Button className="bg-black text-white font-bold border-3 border-black rounded-xl">
                            Explorar catálogo →
                        </Button>
                    </Link>
                </div>
            ) : (
                <div className="space-y-6">
                    {courses.map((course) => (
                        <Link
                            key={course.id}
                            href={`/dashboard/courses/${course.id}`}
                            className="group block bg-white border-4 border-black rounded-3xl overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-4px] transition-all"
                        >
                            <div className="flex flex-col md:flex-row">
                                {/* Image */}
                                <div className={`${course.bgColor} relative w-full md:w-64 h-48 md:h-auto overflow-hidden border-b-4 md:border-b-0 md:border-r-4 border-black shrink-0`}>
                                    <Image
                                        src={course.image}
                                        alt={course.title}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-all">
                                        <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center border-2 border-black">
                                            <Play className="w-6 h-6 text-black ml-0.5" />
                                        </div>
                                    </div>
                                </div>

                                {/* Info */}
                                <div className="flex-1 p-6">
                                    <span className="inline-block bg-black text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                                        {course.category}
                                    </span>
                                    <h3 className="text-xl font-black mb-2 group-hover:text-[#6366F1] transition-colors">
                                        {course.title}
                                    </h3>

                                    {/* Progress */}
                                    <div className="mb-4">
                                        <div className="flex items-center justify-between text-sm mb-2">
                                            <span className="text-gray-500 font-medium">
                                                {course.completedLessons} de {course.totalLessons} lecciones
                                            </span>
                                            <span className="font-bold text-[#6366F1]">{course.progress}%</span>
                                        </div>
                                        <div className="h-3 bg-gray-200 rounded-full border-2 border-black overflow-hidden">
                                            <div
                                                className="h-full bg-gradient-to-r from-[#6366F1] to-[#2F81F7] transition-all"
                                                style={{ width: `${course.progress}%` }}
                                            />
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-400 flex items-center gap-1">
                                            <Clock className="w-4 h-4" /> {course.lastAccessed}
                                        </span>
                                        <span className="text-[#6366F1] font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                                            Continuar <ArrowRight className="w-4 h-4" />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    )
}
