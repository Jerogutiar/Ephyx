"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import Image from "next/image"
import {
    BookOpen,
    Plus,
    Search,
    Edit2,
    Trash2,
    Eye,
    EyeOff,
    ChevronLeft,
    ChevronRight,
    AlertCircle,
    CheckCircle,
    FileEdit,
    Loader2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import * as api from "@/lib/api"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

interface Course {
    id: string;
    title: string;
    description: string | null;
    imageUrl: string | null;
    category: string | null;
    instructor: string | null;
    duration: string | null;
    level: string | null;
    status: number;
    totalLessons: number;
    lastModified: string;
}

export default function AdminCoursesPage() {
    const router = useRouter()
    const [courses, setCourses] = useState<Course[]>([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState("")
    const [statusFilter, setStatusFilter] = useState("all")
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const [totalCount, setTotalCount] = useState(0)
    const [actionLoading, setActionLoading] = useState<string | null>(null)

    // Modal states
    const [deleteCourseId, setDeleteCourseId] = useState<string | null>(null)
    const [showDeleteDialog, setShowDeleteDialog] = useState(false)

    // Publish Modal states
    const [showPublishDialog, setShowPublishDialog] = useState(false)
    const [publishCourseId, setPublishCourseId] = useState<string | null>(null)
    const [publishAction, setPublishAction] = useState<'publish' | 'unpublish'>('publish')

    useEffect(() => {
        const isAdmin = localStorage.getItem("isAdmin") === "true" || localStorage.getItem("userEmail") === "admin@ephyx.com"
        if (!isAdmin) {
            router.push("/dashboard")
            return
        }
        loadCourses()
    }, [page, statusFilter, router])

    const loadCourses = async () => {
        setLoading(true)
        try {
            const status = statusFilter === "all" ? undefined : statusFilter
            const result = await api.searchCourses(searchQuery || undefined, status, page, 10)
            setCourses(result.items)
            setTotalPages(result.totalPages)
            setTotalCount(result.totalCount)
        } catch (error) {
            console.error("Error loading courses:", error)
        } finally {
            setLoading(false)
        }
    }

    const handleSearch = () => {
        setPage(1)
        loadCourses()
    }

    const confirmPublish = (id: string, action: 'publish' | 'unpublish') => {
        setPublishCourseId(id)
        setPublishAction(action)
        setShowPublishDialog(true)
    }

    const handlePublishAction = async () => {
        if (!publishCourseId) return

        setActionLoading(publishCourseId)
        try {
            if (publishAction === 'publish') {
                await api.publishCourse(publishCourseId)
            } else {
                await api.unpublishCourse(publishCourseId)
            }
            loadCourses()
            setShowPublishDialog(false)
            setPublishCourseId(null)
        } catch (error: any) {
            alert(error.message || `Error al ${publishAction === 'publish' ? 'publicar' : 'despublicar'} el curso`)
        } finally {
            setActionLoading(null)
        }
    }

    const confirmDelete = (id: string) => {
        setDeleteCourseId(id)
        setShowDeleteDialog(true)
    }

    const handleDelete = async () => {
        if (!deleteCourseId) return

        setActionLoading(deleteCourseId)
        try {
            await api.deleteCourse(deleteCourseId)
            loadCourses()
            setShowDeleteDialog(false)
            setDeleteCourseId(null)
        } catch (error) {
            alert("Error al eliminar el curso")
        } finally {
            setActionLoading(null)
        }
    }

    return (
        <div>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-3xl font-black">Gestión de Cursos</h1>
                    <p className="text-gray-600">Administra todos los cursos de la plataforma</p>
                </div>
                <Link href="/dashboard/admin/courses/new">
                    <Button className="bg-black text-white border-3 border-black rounded-xl font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">
                        <Plus className="w-5 h-5 mr-2" />
                        Nuevo Curso
                    </Button>
                </Link>
            </div>

            {/* Filters */}
            <div className="bg-white border-4 border-black rounded-2xl p-4 mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                            placeholder="Buscar cursos..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                            className="pl-10 border-3 border-black rounded-xl h-11"
                        />
                    </div>
                    <select
                        value={statusFilter}
                        onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
                        className="border-3 border-black rounded-xl px-4 py-2 font-semibold bg-white h-11"
                    >
                        <option value="all">Todos los estados</option>
                        <option value="Published">Publicados</option>
                        <option value="Draft">Borradores</option>
                    </select>
                    <Button
                        onClick={handleSearch}
                        className="bg-[#6366F1] text-white border-3 border-black rounded-xl font-bold h-11"
                    >
                        Buscar
                    </Button>
                </div>
            </div>

            {/* Results count */}
            <p className="text-sm font-medium text-gray-500 mb-4">
                {totalCount} curso{totalCount !== 1 ? "s" : ""} encontrado{totalCount !== 1 ? "s" : ""}
            </p>

            {/* Courses Table */}
            <div className="bg-white border-4 border-black rounded-3xl overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                {loading ? (
                    <div className="p-12 text-center">
                        <Loader2 className="w-12 h-12 mx-auto animate-spin text-gray-400" />
                        <p className="text-gray-500 mt-4">Cargando cursos...</p>
                    </div>
                ) : courses.length === 0 ? (
                    <div className="p-12 text-center">
                        <BookOpen className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                        <h3 className="text-xl font-black mb-2">No se encontraron cursos</h3>
                        <p className="text-gray-500 mb-6">Crea tu primer curso para empezar</p>
                        <Link href="/dashboard/admin/courses/new">
                            <Button className="bg-black text-white border-3 border-black rounded-xl font-bold">
                                <Plus className="w-5 h-5 mr-2" />
                                Crear Curso
                            </Button>
                        </Link>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b-3 border-black">
                                <tr>
                                    <th className="text-left p-4 font-black">Curso</th>
                                    <th className="text-left p-4 font-black hidden md:table-cell">Categoría</th>
                                    <th className="text-left p-4 font-black hidden lg:table-cell">Lecciones</th>
                                    <th className="text-left p-4 font-black">Estado</th>
                                    <th className="text-right p-4 font-black">Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {courses.map((course) => (
                                    <tr key={course.id} className="border-b-2 border-gray-100 hover:bg-gray-50">
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-14 h-14 bg-gray-100 border-2 border-black rounded-xl overflow-hidden shrink-0">
                                                    {course.imageUrl ? (
                                                        <Image
                                                            src={course.imageUrl}
                                                            alt={course.title}
                                                            width={56}
                                                            height={56}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center">
                                                            <BookOpen className="w-6 h-6 text-gray-400" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="font-bold truncate">{course.title}</p>
                                                    <p className="text-sm text-gray-500 truncate">{course.instructor || "Sin instructor"}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4 hidden md:table-cell">
                                            <span className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium">
                                                {course.category || "Sin categoría"}
                                            </span>
                                        </td>
                                        <td className="p-4 hidden lg:table-cell">
                                            <span className="font-bold">{course.totalLessons}</span> lecciones
                                        </td>
                                        <td className="p-4">
                                            {course.status === 1 ? (
                                                <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold">
                                                    <CheckCircle className="w-4 h-4" />
                                                    Publicado
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-bold">
                                                    <FileEdit className="w-4 h-4" />
                                                    Borrador
                                                </span>
                                            )}
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center justify-end gap-2">
                                                {actionLoading === course.id ? (
                                                    <Loader2 className="w-5 h-5 animate-spin" />
                                                ) : (
                                                    <>
                                                        {course.status === 1 ? (
                                                            <button
                                                                onClick={() => confirmPublish(course.id, 'unpublish')}
                                                                className="p-2 hover:bg-yellow-100 rounded-lg transition-colors"
                                                                title="Despublicar"
                                                            >
                                                                <EyeOff className="w-5 h-5 text-yellow-600" />
                                                            </button>
                                                        ) : (
                                                            <button
                                                                onClick={() => confirmPublish(course.id, 'publish')}
                                                                className="p-2 hover:bg-green-100 rounded-lg transition-colors"
                                                                title="Publicar"
                                                            >
                                                                <Eye className="w-5 h-5 text-green-600" />
                                                            </button>
                                                        )}
                                                        <Link href={`/dashboard/admin/courses/${course.id}`}>
                                                            <button className="p-2 hover:bg-blue-100 rounded-lg transition-colors" title="Editar">
                                                                <Edit2 className="w-5 h-5 text-blue-600" />
                                                            </button>
                                                        </Link>
                                                        <button
                                                            onClick={() => handleDelete(course.id)}
                                                            className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                                                            title="Eliminar"
                                                        >
                                                            <Trash2 className="w-5 h-5 text-red-600" />
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-between p-4 border-t-3 border-black">
                        <p className="text-sm text-gray-500">
                            Página {page} de {totalPages}
                        </p>
                        <div className="flex gap-2">
                            <Button
                                variant="outline"
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page === 1}
                                className="border-2 border-black rounded-lg"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </Button>
                            <Button
                                variant="outline"
                                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                disabled={page === totalPages}
                                className="border-2 border-black rounded-lg"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
