"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { BookOpen, Clock, Search, Filter, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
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

export default function CoursesPage() {
    const [courses, setCourses] = useState<Course[]>([])
    const [filteredCourses, setFilteredCourses] = useState<Course[]>([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState("")
    const [categoryFilter, setCategoryFilter] = useState("all")
    const [levelFilter, setLevelFilter] = useState("all")

    useEffect(() => {
        loadCourses()
    }, [])

    useEffect(() => {
        filterCourses()
    }, [courses, searchQuery, categoryFilter, levelFilter])

    const loadCourses = async () => {
        try {
            const response = await api.searchCourses(undefined, 'Published', 1, 100)
            setCourses(response.items || [])
        } catch (error) {
            console.error('Error loading courses:', error)
        } finally {
            setLoading(false)
        }
    }

    const filterCourses = () => {
        let result = courses

        if (searchQuery) {
            result = result.filter(c =>
                c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (c.description && c.description.toLowerCase().includes(searchQuery.toLowerCase()))
            )
        }

        if (categoryFilter !== "all") {
            result = result.filter(c => c.category === categoryFilter)
        }

        if (levelFilter !== "all") {
            result = result.filter(c => c.level?.toLowerCase() === levelFilter.toLowerCase())
        }

        setFilteredCourses(result)
    }

    const getLevelColor = (level?: string) => {
        if (!level) return 'bg-gray-100 text-gray-700 border-gray-400'
        switch (level.toLowerCase()) {
            case 'principiante': return 'bg-green-100 text-green-700 border-green-400'
            case 'intermedio': return 'bg-yellow-100 text-yellow-700 border-yellow-400'
            case 'avanzado': return 'bg-red-100 text-red-700 border-red-400'
            default: return 'bg-gray-100 text-gray-700 border-gray-400'
        }
    }

    const categories = [...new Set(courses.map(c => c.category).filter(Boolean))]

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
        <div>
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                    <Link href="/dashboard">
                        <Button variant="outline" className="border-3 border-black rounded-xl hover:bg-gray-100">
                            <ArrowLeft className="w-5 h-5" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-3xl font-black">Catálogo de Cursos</h1>
                        <p className="text-gray-600 font-medium">Explora todos nuestros cursos disponibles</p>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white border-4 border-black rounded-2xl p-4 mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Buscar cursos..."
                            className="pl-12 border-3 border-black rounded-xl h-12 text-base"
                        />
                    </div>
                    {categories.length > 0 && (
                        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                            <SelectTrigger className="w-full sm:w-48 border-3 border-black rounded-xl h-12">
                                <Filter className="w-4 h-4 mr-2" />
                                <SelectValue placeholder="Categoría" />
                            </SelectTrigger>
                            <SelectContent className="border-3 border-black rounded-xl">
                                <SelectItem value="all">Todas las categorías</SelectItem>
                                {categories.map(cat => (
                                    <SelectItem key={cat} value={cat!}>{cat}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    )}
                    <Select value={levelFilter} onValueChange={setLevelFilter}>
                        <SelectTrigger className="w-full sm:w-40 border-3 border-black rounded-xl h-12">
                            <SelectValue placeholder="Nivel" />
                        </SelectTrigger>
                        <SelectContent className="border-3 border-black rounded-xl">
                            <SelectItem value="all">Todos los niveles</SelectItem>
                            <SelectItem value="Principiante">Principiante</SelectItem>
                            <SelectItem value="Intermedio">Intermedio</SelectItem>
                            <SelectItem value="Avanzado">Avanzado</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {/* Results count */}
            <p className="text-sm font-medium text-gray-500 mb-4">
                {filteredCourses.length} curso{filteredCourses.length !== 1 ? 's' : ''} encontrado{filteredCourses.length !== 1 ? 's' : ''}
            </p>

            {/* Courses Grid */}
            {filteredCourses.length === 0 ? (
                <div className="bg-white border-4 border-black rounded-3xl p-12 text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                    <div className="w-20 h-20 bg-gray-100 border-3 border-black rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <BookOpen className="w-10 h-10 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-black mb-2">No se encontraron cursos</h3>
                    <p className="text-gray-500 mb-6">Intenta con otros filtros de búsqueda</p>
                    <Button
                        onClick={() => {
                            setCategoryFilter("all")
                            setLevelFilter("all")
                            setSearchQuery("")
                        }}
                        variant="outline"
                        className="border-3 border-black rounded-xl font-bold"
                    >
                        Limpiar filtros
                    </Button>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredCourses.map((course) => (
                        <Link
                            key={course.id}
                            href={`/dashboard/courses/${course.id}`}
                            className="group bg-white border-4 border-black rounded-3xl overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-4px] transition-all duration-300"
                        >
                            {/* Course Image */}
                            <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600 border-b-4 border-black">
                                {course.imageUrl ? (
                                    <Image
                                        src={course.imageUrl}
                                        alt={course.title}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <BookOpen className="w-16 h-16 text-white/50" />
                                    </div>
                                )}
                                {course.category && (
                                    <div className="absolute top-3 left-3">
                                        <span className="bg-white border-2 border-black px-3 py-1 rounded-full text-xs font-bold">
                                            {course.category}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Course Info */}
                            <div className="p-5">
                                <h3 className="text-lg font-black mb-1 group-hover:text-blue-600 transition-colors line-clamp-2">
                                    {course.title}
                                </h3>
                                {course.instructor && (
                                    <p className="text-xs text-gray-600 font-medium">
                                        {course.instructor}
                                    </p>
                                )}

                                {course.instructor && (
                                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                                        <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full border-2 border-black flex items-center justify-center text-white text-xs font-bold">
                                            {course.instructor.charAt(0)}
                                        </div>
                                        <span className="font-medium">{course.instructor}</span>
                                    </div>
                                )}

                                <div className="flex items-center gap-3 text-sm text-gray-600 mb-4">
                                    {course.duration && (
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-4 h-4" /> {course.duration}
                                        </span>
                                    )}
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold border-2 ${getLevelColor(course.level)}`}>
                                        {course.level || 'Todos los niveles'}
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    )
}
