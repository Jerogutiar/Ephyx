"use client"

import { TrendingUp, Clock, BookOpen, CheckCircle, Award, Flame, Target, Calendar } from "lucide-react"

export default function ProgressPage() {
    // Simulated progress data
    const stats = {
        totalHours: 24,
        coursesCompleted: 1,
        coursesInProgress: 2,
        lessonsCompleted: 12,
        currentStreak: 5,
        longestStreak: 12,
        points: 350,
        level: 3,
    }

    const weeklyActivity = [
        { day: "Lun", hours: 2.5, active: true },
        { day: "Mar", hours: 1.5, active: true },
        { day: "Mié", hours: 3, active: true },
        { day: "Jue", hours: 0.5, active: true },
        { day: "Vie", hours: 2, active: true },
        { day: "Sáb", hours: 0, active: false },
        { day: "Dom", hours: 0, active: false },
    ]

    const recentLessons = [
        { title: "API Routes y Fetching", course: "React y Next.js", date: "Hace 2 horas", completed: true },
        { title: "Routing con Next.js", course: "React y Next.js", date: "Ayer", completed: true },
        { title: "Estado y Hooks", course: "React y Next.js", date: "Hace 2 días", completed: true },
        { title: "Fundamentos del Diseño Visual", course: "Diseño UI/UX", date: "Hace 3 días", completed: true },
    ]

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-black mb-2">Mi Progreso</h1>
                <p className="text-gray-600">Sigue tu evolución como estudiante</p>
            </div>

            {/* Streak and Level */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gradient-to-br from-[#FF6B6B] to-[#FF8E53] border-4 border-black rounded-3xl p-6 text-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                    <div className="flex items-center justify-between mb-4">
                        <Flame className="w-10 h-10" />
                        <span className="text-5xl font-black">{stats.currentStreak}</span>
                    </div>
                    <h3 className="text-xl font-black mb-1">Racha actual</h3>
                    <p className="text-white/80 text-sm">días consecutivos estudiando</p>
                    <p className="text-white/60 text-xs mt-2">Récord: {stats.longestStreak} días</p>
                </div>

                <div className="bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] border-4 border-black rounded-3xl p-6 text-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                    <div className="flex items-center justify-between mb-4">
                        <Award className="w-10 h-10" />
                        <span className="text-5xl font-black">{stats.level}</span>
                    </div>
                    <h3 className="text-xl font-black mb-1">Nivel actual</h3>
                    <p className="text-white/80 text-sm">{stats.points} puntos acumulados</p>
                    <div className="mt-3 h-2 bg-white/30 rounded-full overflow-hidden">
                        <div className="h-full bg-white w-[70%]" />
                    </div>
                    <p className="text-white/60 text-xs mt-1">150 puntos para el siguiente nivel</p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white border-4 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <Clock className="w-8 h-8 text-[#2F81F7] mb-2" />
                    <p className="text-3xl font-black">{stats.totalHours}h</p>
                    <p className="text-sm text-gray-500 font-medium">Tiempo total</p>
                </div>
                <div className="bg-white border-4 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <CheckCircle className="w-8 h-8 text-[#22C55E] mb-2" />
                    <p className="text-3xl font-black">{stats.coursesCompleted}</p>
                    <p className="text-sm text-gray-500 font-medium">Cursos terminados</p>
                </div>
                <div className="bg-white border-4 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <BookOpen className="w-8 h-8 text-[#F59E0B] mb-2" />
                    <p className="text-3xl font-black">{stats.coursesInProgress}</p>
                    <p className="text-sm text-gray-500 font-medium">En progreso</p>
                </div>
                <div className="bg-white border-4 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <Target className="w-8 h-8 text-[#EC4899] mb-2" />
                    <p className="text-3xl font-black">{stats.lessonsCompleted}</p>
                    <p className="text-sm text-gray-500 font-medium">Lecciones</p>
                </div>
            </div>

            {/* Weekly Activity */}
            <div className="bg-white border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-8">
                <div className="flex items-center gap-3 mb-6">
                    <Calendar className="w-6 h-6" />
                    <h3 className="text-xl font-black">Actividad de la semana</h3>
                </div>
                <div className="flex items-end justify-between gap-2 h-32">
                    {weeklyActivity.map((day, index) => (
                        <div key={index} className="flex-1 flex flex-col items-center">
                            <div
                                className={`w-full rounded-t-lg border-2 border-black transition-all ${day.active
                                        ? 'bg-gradient-to-t from-[#6366F1] to-[#8B5CF6]'
                                        : 'bg-gray-200'
                                    }`}
                                style={{ height: `${Math.max(day.hours * 20, 8)}px` }}
                            />
                            <p className="text-xs font-bold mt-2 text-gray-600">{day.day}</p>
                            <p className="text-xs text-gray-400">{day.hours}h</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center gap-3 mb-6">
                    <TrendingUp className="w-6 h-6" />
                    <h3 className="text-xl font-black">Actividad reciente</h3>
                </div>
                <div className="space-y-4">
                    {recentLessons.map((lesson, index) => (
                        <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl">
                            <div className="w-10 h-10 bg-green-100 border-2 border-green-400 rounded-full flex items-center justify-center">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                            </div>
                            <div className="flex-1">
                                <p className="font-bold text-sm">{lesson.title}</p>
                                <p className="text-xs text-gray-500">{lesson.course}</p>
                            </div>
                            <span className="text-xs text-gray-400">{lesson.date}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
