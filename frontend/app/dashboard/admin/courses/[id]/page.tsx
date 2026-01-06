"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import {
    ArrowLeft,
    Save,
    Loader2,
    Plus,
    Edit2,
    Trash2,
    ArrowUp,
    ArrowDown,
    GripVertical,
    BookOpen,
    CheckCircle,
    FileEdit
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter
} from "@/components/ui/dialog"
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
import * as api from "@/lib/api"

interface Lesson {
    id: string;
    title: string;
    content: string | null;
    duration: string | null;
    order: number;
}

export default function EditCoursePage() {
    const router = useRouter()
    const params = useParams()
    const courseId = params.id as string

    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [course, setCourse] = useState<any>(null)
    const [lessons, setLessons] = useState<Lesson[]>([])

    // Modal states
    const [showSuccessModal, setShowSuccessModal] = useState(false)
    const [deleteLessonId, setDeleteLessonId] = useState<string | null>(null)
    const [showDeleteDialog, setShowDeleteDialog] = useState(false)
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        imageUrl: "",
        category: "",
        instructor: "",
        duration: "",
        level: ""
    })

    // Lesson form
    const [showLessonForm, setShowLessonForm] = useState(false)
    const [editingLesson, setEditingLesson] = useState<Lesson | null>(null)
    const [lessonForm, setLessonForm] = useState({
        title: "",
        content: "",
        duration: "",
        order: 1
    })
    const [lessonLoading, setLessonLoading] = useState(false)

    useEffect(() => {
        loadCourse()
        loadLessons()
    }, [courseId])

    const loadCourse = async () => {
        try {
            const data = await api.getCourse(courseId)
            setCourse(data)
            setFormData({
                title: data.title || "",
                description: data.description || "",
                imageUrl: data.imageUrl || "",
                category: data.category || "",
                instructor: data.instructor || "",
                duration: data.duration || "",
                level: data.level || ""
            })
        } catch (error) {
            console.error("Error loading course:", error)
            alert("Error al cargar el curso")
        } finally {
            setLoading(false)
        }
    }

    const loadLessons = async () => {
        try {
            const data = await api.getLessons(courseId)
            setLessons(data.sort((a, b) => a.order - b.order))
        } catch (error) {
            console.error("Error loading lessons:", error)
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)

        try {
            await api.updateCourse(courseId, {
                title: formData.title,
                description: formData.description || undefined,
                imageUrl: formData.imageUrl || undefined,
                category: formData.category || undefined,
                instructor: formData.instructor || undefined,
                duration: formData.duration || undefined,
                level: formData.level || undefined
            })
            setShowSuccessModal(true)
        } catch (error: any) {
            // Error handling can use alert locally or simpler UI
            alert(error.message || "Error al actualizar el curso")
        } finally {
            setSaving(false)
        }
    }

    // Lesson handlers
    const openNewLessonForm = () => {
        setEditingLesson(null)
        setLessonForm({
            title: "",
            content: "",
            duration: "",
            order: lessons.length + 1
        })
        setShowLessonForm(true)
    }

    const openEditLessonForm = (lesson: Lesson) => {
        setEditingLesson(lesson)
        setLessonForm({
            title: lesson.title,
            content: lesson.content || "",
            duration: lesson.duration || "",
            order: lesson.order
        })
        setShowLessonForm(true)
    }

    const handleLessonSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!lessonForm.title.trim()) {
            alert("El título de la lección es requerido")
            return
        }

        setLessonLoading(true)
        try {
            if (editingLesson) {
                await api.updateLesson(courseId, editingLesson.id, {
                    title: lessonForm.title,
                    order: lessonForm.order,
                    content: lessonForm.content || undefined,
                    duration: lessonForm.duration || undefined
                })
            } else {
                await api.createLesson(courseId, {
                    title: lessonForm.title,
                    order: lessonForm.order,
                    content: lessonForm.content || undefined,
                    duration: lessonForm.duration || undefined
                })
            }
            setShowLessonForm(false)
            loadLessons()
        } catch (error: any) {
            alert(error.message || "Error al guardar la lección")
        } finally {
            setLessonLoading(false)
        }
    }

    const confirmDeleteLesson = (lessonId: string) => {
        setDeleteLessonId(lessonId)
        setShowDeleteDialog(true)
    }

    const handleDeleteLesson = async () => {
        if (!deleteLessonId) return

        try {
            await api.deleteLesson(courseId, deleteLessonId)
            loadLessons()
            setShowDeleteDialog(false)
            setDeleteLessonId(null)
        } catch (error) {
            alert("Error al eliminar la lección")
        }
    }

    const handleReorderLesson = async (lessonId: string, direction: 'up' | 'down') => {
        try {
            await api.reorderLesson(courseId, lessonId, direction)
            loadLessons()
        } catch (error) {
            alert("Error al reordenar la lección")
        }
    }

    const imageOptions = [
        { label: "Web Design", value: "/images/web-design.svg" },
        { label: "Studio Workspace", value: "/images/studio-workspace.svg" },
        { label: "Venture Workspace", value: "/images/venture-workspace.svg" },
        { label: "Product Design", value: "/images/product-design.svg" },
        { label: "User Research", value: "/images/user-research.svg" },
        { label: "Motion Graphics", value: "/images/motion-graphics.svg" },
    ]

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <Loader2 className="w-12 h-12 animate-spin text-gray-400" />
            </div>
        )
    }

    return (
        <div>
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <Link href="/dashboard/admin/courses">
                    <Button variant="outline" className="border-3 border-black rounded-xl">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                </Link>
                <div className="flex-1">
                    <h1 className="text-3xl font-black">Editar Curso</h1>
                    <p className="text-gray-600">{course?.title}</p>
                </div>

                <div className="flex items-center gap-3">
                    <Link href="/dashboard/admin/courses">
                        <Button className="bg-white text-black border-3 border-black rounded-xl font-bold hover:bg-gray-100">
                            Finalizar
                        </Button>
                    </Link>
                    {course?.status === 1 ? (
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
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Course Form */}
                <div className="lg:col-span-2">
                    <form onSubmit={handleSubmit}>
                        <div className="bg-white border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                            <h2 className="text-xl font-black mb-6">Información del Curso</h2>

                            <div className="space-y-5">
                                <div>
                                    <label className="block text-sm font-bold mb-2">Título *</label>
                                    <Input
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        className="border-3 border-black rounded-xl h-12"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold mb-2">Descripción</label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        rows={3}
                                        className="w-full border-3 border-black rounded-xl p-3 resize-none"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-bold mb-2">Categoría</label>
                                        <select
                                            name="category"
                                            value={formData.category}
                                            onChange={handleChange}
                                            className="w-full border-3 border-black rounded-xl h-12 px-3 font-semibold bg-white"
                                        >
                                            <option value="">Selecciona</option>
                                            <option value="Desarrollo Web">Desarrollo Web</option>
                                            <option value="Diseño UI/UX">Diseño UI/UX</option>
                                            <option value="Diseño de Producto">Diseño de Producto</option>
                                            <option value="Motion Graphics">Motion Graphics</option>
                                            <option value="Investigación UX">Investigación UX</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold mb-2">Instructor</label>
                                        <Input
                                            name="instructor"
                                            value={formData.instructor}
                                            onChange={handleChange}
                                            className="border-3 border-black rounded-xl h-12"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-sm font-bold mb-2">Duración</label>
                                        <Input
                                            name="duration"
                                            value={formData.duration}
                                            onChange={handleChange}
                                            placeholder="30 horas"
                                            className="border-3 border-black rounded-xl h-12"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold mb-2">Nivel</label>
                                        <select
                                            name="level"
                                            value={formData.level}
                                            onChange={handleChange}
                                            className="w-full border-3 border-black rounded-xl h-12 px-3 font-semibold bg-white"
                                        >
                                            <option value="">Selecciona</option>
                                            <option value="Principiante">Principiante</option>
                                            <option value="Intermedio">Intermedio</option>
                                            <option value="Avanzado">Avanzado</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold mb-2">Imagen</label>
                                        <select
                                            name="imageUrl"
                                            value={formData.imageUrl}
                                            onChange={handleChange}
                                            className="w-full border-3 border-black rounded-xl h-12 px-3 font-semibold bg-white"
                                        >
                                            <option value="">Selecciona</option>
                                            {imageOptions.map(opt => (
                                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 pt-4 border-t-2 border-gray-200">
                                <Button
                                    type="submit"
                                    disabled={saving}
                                    className="bg-black text-white border-3 border-black rounded-xl font-bold h-11"
                                >
                                    {saving ? (
                                        <>
                                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                            Guardando...
                                        </>
                                    ) : (
                                        <>
                                            <Save className="w-5 h-5 mr-2" />
                                            Guardar Cambios
                                        </>
                                    )}
                                </Button>
                            </div>
                        </div>
                    </form>
                </div>

                {/* Lessons Panel */}
                <div>
                    <div className="bg-white border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-black flex items-center gap-2">
                                <BookOpen className="w-6 h-6" />
                                Lecciones
                            </h2>
                            <Button
                                onClick={openNewLessonForm}
                                size="sm"
                                className="bg-[#22C55E] text-white border-2 border-black rounded-lg font-bold"
                            >
                                <Plus className="w-4 h-4" />
                            </Button>
                        </div>

                        {lessons.length === 0 ? (
                            <div className="text-center py-8">
                                <BookOpen className="w-12 h-12 mx-auto text-gray-300 mb-2" />
                                <p className="text-gray-500 text-sm">No hay lecciones</p>
                                <Button
                                    onClick={openNewLessonForm}
                                    size="sm"
                                    variant="outline"
                                    className="mt-3 border-2 border-black rounded-lg font-bold"
                                >
                                    <Plus className="w-4 h-4 mr-1" />
                                    Añadir
                                </Button>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                {lessons.map((lesson, index) => (
                                    <div
                                        key={lesson.id}
                                        className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl border-2 border-gray-200"
                                    >
                                        <div className="flex flex-col gap-0.5">
                                            <button
                                                onClick={() => handleReorderLesson(lesson.id, 'up')}
                                                disabled={index === 0}
                                                className="p-0.5 hover:bg-gray-200 rounded disabled:opacity-30"
                                            >
                                                <ArrowUp className="w-3 h-3" />
                                            </button>
                                            <button
                                                onClick={() => handleReorderLesson(lesson.id, 'down')}
                                                disabled={index === lessons.length - 1}
                                                className="p-0.5 hover:bg-gray-200 rounded disabled:opacity-30"
                                            >
                                                <ArrowDown className="w-3 h-3" />
                                            </button>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-bold text-sm truncate">{lesson.title}</p>
                                            <p className="text-xs text-gray-500">{lesson.duration || 'Sin duración'}</p>
                                        </div>
                                        <div className="flex gap-1">
                                            <button
                                                onClick={() => openEditLessonForm(lesson)}
                                                className="p-1.5 hover:bg-blue-100 rounded-lg"
                                            >
                                                <Edit2 className="w-4 h-4 text-blue-600" />
                                            </button>
                                            <button
                                                onClick={() => confirmDeleteLesson(lesson.id)}
                                                className="p-1.5 hover:bg-red-100 rounded-lg"
                                            >
                                                <Trash2 className="w-4 h-4 text-red-600" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Lesson Form Modal */}
            {
                showLessonForm && (
                    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                        <div className="bg-white border-4 border-black rounded-3xl p-6 w-full max-w-md shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                            <h3 className="text-xl font-black mb-4">
                                {editingLesson ? "Editar Lección" : "Nueva Lección"}
                            </h3>

                            <form onSubmit={handleLessonSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-bold mb-2">Título *</label>
                                    <Input
                                        value={lessonForm.title}
                                        onChange={(e) => setLessonForm(prev => ({ ...prev, title: e.target.value }))}
                                        className="border-3 border-black rounded-xl h-11"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2">Contenido</label>
                                    <textarea
                                        value={lessonForm.content}
                                        onChange={(e) => setLessonForm(prev => ({ ...prev, content: e.target.value }))}
                                        rows={3}
                                        className="w-full border-3 border-black rounded-xl p-3 resize-none"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-bold mb-2">Duración</label>
                                        <Input
                                            value={lessonForm.duration}
                                            onChange={(e) => setLessonForm(prev => ({ ...prev, duration: e.target.value }))}
                                            placeholder="45 min"
                                            className="border-3 border-black rounded-xl h-11"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold mb-2">Orden</label>
                                        <Input
                                            type="number"
                                            min={1}
                                            value={lessonForm.order}
                                            onChange={(e) => setLessonForm(prev => ({ ...prev, order: parseInt(e.target.value) || 1 }))}
                                            className="border-3 border-black rounded-xl h-11"
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-3 pt-4">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => setShowLessonForm(false)}
                                        className="flex-1 border-3 border-black rounded-xl font-bold h-11"
                                    >
                                        Cancelar
                                    </Button>
                                    <Button
                                        type="submit"
                                        disabled={lessonLoading}
                                        className="flex-1 bg-black text-white border-3 border-black rounded-xl font-bold h-11"
                                    >
                                        {lessonLoading ? (
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                        ) : (
                                            "Guardar"
                                        )}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>
                )
            }

            <Dialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
                <DialogContent className="sm:max-w-md border-4 border-black rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-black">¡ Curso Actualizado !</DialogTitle>
                        <DialogDescription className="text-gray-600 text-lg">
                            Los cambios se han guardado correctamente.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="flex justify-end p-4">
                        <Button
                            onClick={() => setShowSuccessModal(false)}
                            className="bg-black text-white font-bold border-3 border-black rounded-xl w-full h-12"
                        >
                            Aceptar
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                <AlertDialogContent className="border-4 border-black rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                    <AlertDialogHeader>
                        <AlertDialogTitle className="text-xl font-black">¿Estás seguro?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Esta acción no se puede deshacer. La lección será eliminada permanentemente.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel className="border-3 border-black rounded-xl font-bold">Cancelar</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleDeleteLesson}
                            className="bg-red-500 hover:bg-red-600 text-white border-3 border-black rounded-xl font-bold"
                        >
                            Eliminar
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div >
    )
}
