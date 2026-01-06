"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Heart, Clock, Star, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const SAMPLE_FAVORITES = [
    {
        id: "motion-graphics",
        title: "Motion Graphics y Animación",
        category: "Motion Graphics",
        image: "/images/motion-graphics.svg",
        bgColor: "bg-[#8B5CF6]",
        duration: "32 horas",
        rating: 4.7,
    },
    {
        id: "investigacion-ux",
        title: "Investigación UX Profesional",
        category: "Investigación UX",
        image: "/images/user-research.svg",
        bgColor: "bg-[#EC4899]",
        duration: "25 horas",
        rating: 4.9,
    },
    {
        id: "diseno-producto",
        title: "Diseño de Producto Digital",
        category: "Diseño de Producto",
        image: "/images/product-design.svg",
        bgColor: "bg-[#F59E0B]",
        duration: "28 horas",
        rating: 4.8,
    },
]

export default function FavoritesPage() {
    const [favorites, setFavorites] = useState(SAMPLE_FAVORITES)

    const removeFavorite = (id: string) => {
        setFavorites(prev => prev.filter(f => f.id !== id))
    }

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-black mb-2">Favoritos</h1>
                <p className="text-gray-600">Cursos que te interesan para más tarde</p>
            </div>

            {favorites.length === 0 ? (
                <div className="bg-white border-4 border-black rounded-3xl p-12 text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                    <Heart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                    <h3 className="text-xl font-black mb-2">No tienes favoritos</h3>
                    <p className="text-gray-500 mb-6">Guarda cursos que te interesen para acceder rápidamente</p>
                    <Link href="/dashboard/courses">
                        <Button className="bg-black text-white font-bold border-3 border-black rounded-xl">
                            Explorar catálogo →
                        </Button>
                    </Link>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {favorites.map((course) => (
                        <div
                            key={course.id}
                            className="group bg-white border-4 border-black rounded-3xl overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-4px] transition-all"
                        >
                            {/* Image */}
                            <div className={`${course.bgColor} relative h-40 overflow-hidden border-b-4 border-black`}>
                                <Image
                                    src={course.image}
                                    alt={course.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                {/* Remove button */}
                                <button
                                    onClick={() => removeFavorite(course.id)}
                                    className="absolute top-3 right-3 w-10 h-10 bg-white border-2 border-black rounded-full flex items-center justify-center hover:bg-red-50 hover:border-red-500 transition-colors group/btn"
                                >
                                    <Heart className="w-5 h-5 fill-red-500 text-red-500 group-hover/btn:hidden" />
                                    <Trash2 className="w-5 h-5 text-red-500 hidden group-hover/btn:block" />
                                </button>
                                <div className="absolute top-3 left-3">
                                    <span className="bg-white border-2 border-black px-3 py-1 rounded-full text-xs font-bold">
                                        {course.category}
                                    </span>
                                </div>
                            </div>

                            {/* Info */}
                            <div className="p-5">
                                <h3 className="font-black text-lg mb-3 group-hover:text-[#6366F1] transition-colors line-clamp-2">
                                    {course.title}
                                </h3>
                                <div className="flex items-center gap-3 text-sm text-gray-600 mb-4">
                                    <span className="flex items-center gap-1">
                                        <Clock className="w-4 h-4" /> {course.duration}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Star className="w-4 h-4 text-yellow-500" /> {course.rating}
                                    </span>
                                </div>
                                <Link href={`/dashboard/courses/${course.id}`}>
                                    <Button className="w-full bg-black text-white border-3 border-black rounded-xl font-bold">
                                        Ver curso →
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
