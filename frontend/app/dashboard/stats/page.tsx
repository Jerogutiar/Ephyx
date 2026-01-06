"use client"

import { BarChart3, PieChart, TrendingUp, Clock, BookOpen, Star, Award } from "lucide-react"

export default function StatsPage() {
    const categoryStats = [
        { name: "Desarrollo Web", courses: 2, hours: 15, color: "bg-[#6366F1]" },
        { name: "Diseño UI/UX", courses: 1, hours: 8, color: "bg-[#2F81F7]" },
        { name: "Motion Graphics", courses: 1, hours: 5, color: "bg-[#8B5CF6]" },
    ]

    const monthlyStats = [
        { month: "Sep", hours: 8 },
        { month: "Oct", hours: 12 },
        { month: "Nov", hours: 18 },
        { month: "Dic", hours: 22 },
        { month: "Ene", hours: 24 },
    ]

    const achievements = [
        { name: "Primera lección", description: "Completaste tu primera lección", icon: BookOpen, unlocked: true },
        { name: "Racha de 5 días", description: "5 días consecutivos de estudio", icon: TrendingUp, unlocked: true },
        { name: "Primer curso", description: "Completaste tu primer curso", icon: Award, unlocked: true },
        { name: "Estudiante dedicado", description: "20+ horas de estudio", icon: Clock, unlocked: true },
        { name: "Experto", description: "Completa 5 cursos", icon: Star, unlocked: false },
    ]

    const maxHours = Math.max(...monthlyStats.map(m => m.hours))

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-black mb-2">Estadísticas</h1>
                <p className="text-gray-600">Analiza tu rendimiento de aprendizaje</p>
            </div>

            {/* Overview Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white border-4 border-black rounded-2xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <p className="text-3xl font-black text-[#6366F1]">24h</p>
                    <p className="text-sm text-gray-500 font-medium">Total estudiado</p>
                </div>
                <div className="bg-white border-4 border-black rounded-2xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <p className="text-3xl font-black text-[#22C55E]">4</p>
                    <p className="text-sm text-gray-500 font-medium">Cursos inscritos</p>
                </div>
                <div className="bg-white border-4 border-black rounded-2xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <p className="text-3xl font-black text-[#F59E0B]">12</p>
                    <p className="text-sm text-gray-500 font-medium">Lecciones completadas</p>
                </div>
                <div className="bg-white border-4 border-black rounded-2xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <p className="text-3xl font-black text-[#EC4899]">3.5h</p>
                    <p className="text-sm text-gray-500 font-medium">Promedio semanal</p>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* Monthly Progress */}
                <div className="bg-white border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                    <div className="flex items-center gap-3 mb-6">
                        <BarChart3 className="w-6 h-6" />
                        <h3 className="text-xl font-black">Horas por mes</h3>
                    </div>
                    <div className="flex items-end justify-between gap-3 h-40">
                        {monthlyStats.map((stat, index) => (
                            <div key={index} className="flex-1 flex flex-col items-center">
                                <div
                                    className="w-full bg-gradient-to-t from-[#6366F1] to-[#8B5CF6] rounded-t-lg border-2 border-black transition-all hover:from-[#8B5CF6] hover:to-[#6366F1]"
                                    style={{ height: `${(stat.hours / maxHours) * 100}%` }}
                                />
                                <p className="text-xs font-bold mt-2">{stat.month}</p>
                                <p className="text-xs text-gray-400">{stat.hours}h</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Category Distribution */}
                <div className="bg-white border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                    <div className="flex items-center gap-3 mb-6">
                        <PieChart className="w-6 h-6" />
                        <h3 className="text-xl font-black">Por categoría</h3>
                    </div>
                    <div className="space-y-4">
                        {categoryStats.map((cat, index) => (
                            <div key={index}>
                                <div className="flex items-center justify-between mb-1">
                                    <span className="font-semibold text-sm">{cat.name}</span>
                                    <span className="text-sm text-gray-500">{cat.hours}h</span>
                                </div>
                                <div className="h-4 bg-gray-100 rounded-full border-2 border-black overflow-hidden">
                                    <div
                                        className={`h-full ${cat.color} transition-all`}
                                        style={{ width: `${(cat.hours / 24) * 100}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Achievements */}
            <div className="bg-white border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center gap-3 mb-6">
                    <Award className="w-6 h-6" />
                    <h3 className="text-xl font-black">Logros</h3>
                    <span className="bg-[#6366F1] text-white text-xs font-bold px-2 py-1 rounded-full">
                        4/5
                    </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {achievements.map((achievement, index) => (
                        <div
                            key={index}
                            className={`text-center p-4 rounded-2xl border-3 transition-all ${achievement.unlocked
                                    ? 'bg-gradient-to-br from-[#FFC224] to-[#F59E0B] border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                                    : 'bg-gray-100 border-gray-300 opacity-60'
                                }`}
                        >
                            <div className={`w-12 h-12 mx-auto mb-2 rounded-full flex items-center justify-center ${achievement.unlocked ? 'bg-white border-2 border-black' : 'bg-gray-200'
                                }`}>
                                <achievement.icon className={`w-6 h-6 ${achievement.unlocked ? 'text-black' : 'text-gray-400'}`} />
                            </div>
                            <p className={`font-bold text-xs ${achievement.unlocked ? '' : 'text-gray-400'}`}>
                                {achievement.name}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
