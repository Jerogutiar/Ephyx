"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import {
    BookOpen,
    LayoutDashboard,
    LogOut,
    Menu,
    X,
    TrendingUp,
    Heart,
    Award,
    Settings,
    BarChart3,
    Clock,
    HelpCircle,
    Shield,
    FolderEdit,
    GraduationCap
} from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const router = useRouter()
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const [userName, setUserName] = useState("")
    const [isAdmin, setIsAdmin] = useState(false)

    useEffect(() => {
        const token = localStorage.getItem("token")
        const userEmail = localStorage.getItem("userEmail")
        const adminStatus = localStorage.getItem("isAdmin")

        if (!token) {
            router.push("/login")
        } else {
            const name = userEmail?.split("@")[0] || "Usuario"
            setUserName(name.charAt(0).toUpperCase() + name.slice(1))
            setIsAdmin(adminStatus === "true" || userEmail === "admin@ephyx.com")
        }
    }, [router])

    const handleLogout = () => {
        localStorage.removeItem("token")
        localStorage.removeItem("userEmail")
        localStorage.removeItem("isAdmin")
        router.push("/login")
    }

    const mainNavItems = [
        { href: "/dashboard", label: "Inicio", icon: LayoutDashboard },
        { href: "/dashboard/courses", label: "Catálogo", icon: BookOpen },
        { href: "/dashboard/my-courses", label: "Mis Cursos", icon: Clock },
    ]

    const learnNavItems = [
        { href: "/dashboard/progress", label: "Mi Progreso", icon: TrendingUp },
        { href: "/dashboard/stats", label: "Estadísticas", icon: BarChart3 },
        { href: "/dashboard/certificates", label: "Certificados", icon: Award },
    ]

    const otherNavItems = [
        { href: "/dashboard/favorites", label: "Favoritos", icon: Heart },
        { href: "/dashboard/settings", label: "Configuración", icon: Settings },
        { href: "/dashboard/help", label: "Ayuda", icon: HelpCircle },
    ]

    const adminNavItems = [
        { href: "/dashboard/admin", label: "Panel Admin", icon: Shield },
        { href: "/dashboard/admin/courses", label: "Gestionar Cursos", icon: FolderEdit },
    ]

    const NavSection = ({ title, items }: { title: string, items: typeof mainNavItems }) => (
        <div className="mb-4">
            <div className="flex items-center gap-2 px-4 mb-3">
                <p className="text-[11px] font-black text-black uppercase tracking-widest">{title}</p>
                <div className="flex-1 h-[2px] bg-black/40 rounded-full"></div>
            </div>
            <div className="space-y-1">
                {items.map((item) => {
                    // Use exact match for all paths to prevent multiple active states
                    const isActive = pathname === item.href
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsSidebarOpen(false)}
                            className={`
                                flex items-center gap-3 px-4 py-2.5 rounded-xl font-semibold transition-all duration-200 text-sm
                                ${isActive
                                    ? 'bg-black text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,0.2)]'
                                    : 'hover:bg-gray-100 hover:translate-x-1 text-gray-700'
                                }
                            `}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                        </Link>
                    )
                })}
            </div>
        </div>
    )

    return (
        <div className="min-h-screen bg-[#FFC224]">
            {/* Mobile header */}
            <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b-4 border-black p-4 flex items-center justify-between shadow-[0_4px_0px_0px_rgba(0,0,0,1)]">
                <Link href="/dashboard" className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#FDB927] border-3 border-black rounded-full overflow-hidden">
                        <Image
                            src="/images/design-mode/63407fbdc2d4ac5270385fd4_home-he.png"
                            alt="Ephyx"
                            width={40}
                            height={40}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <span className="text-xl font-black">Ephyx</span>
                </Link>
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    className="border-2 border-black rounded-xl"
                >
                    {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </Button>
            </header>

            <div className="flex">
                {/* Sidebar - Fixed */}
                <aside className={`
                    fixed top-0 left-0 bottom-0 z-50
                    w-64 bg-white border-r-4 border-black
                    transform transition-transform lg:transform-none
                    flex flex-col
                    ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                `}>
                    {/* Logo */}
                    <div className="p-4 border-b-3 border-black">
                        <Link href="/dashboard" className="flex items-center justify-center gap-3">
                            <div className="w-10 h-10 bg-[#FDB927] border-2 border-black rounded-full overflow-hidden shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                                <Image
                                    src="/images/design-mode/63407fbdc2d4ac5270385fd4_home-he.png"
                                    alt="Ephyx"
                                    width={40}
                                    height={40}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <span className="text-xl font-black">Ephyx</span>
                        </Link>
                    </div>

                    {/* Navigation - Scrollable */}
                    <nav className="flex-1 p-3 overflow-y-auto">
                        {isAdmin && <NavSection title="Administración" items={adminNavItems} />}
                        <NavSection title="Principal" items={mainNavItems} />
                        <NavSection title="Aprendizaje" items={learnNavItems} />
                        <NavSection title="Otros" items={otherNavItems} />
                    </nav>

                    {/* User section */}
                    <div className="p-3 border-t-3 border-black">
                        {/* User info */}
                        <div className="flex items-center gap-3 mb-3 p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                            <div className={`w-11 h-11 ${isAdmin ? 'bg-gradient-to-br from-[#FF6B6B] to-[#FF8E53]' : 'bg-gradient-to-br from-[#6366F1] to-[#8B5CF6]'} border-3 border-black rounded-full flex items-center justify-center text-white font-black text-base shadow-[2px_2px_0px_0px_rgba(0,0,0,0.3)]`}>
                                {userName.charAt(0)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="font-black text-sm truncate text-black">{userName}</p>
                                <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${isAdmin ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                                    {isAdmin ? (
                                        <><Shield className="w-3 h-3" /> Admin</>
                                    ) : (
                                        <><GraduationCap className="w-3 h-3" /> Estudiante</>
                                    )}
                                </span>
                            </div>
                        </div>

                        {/* Logout button */}
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-white border-2 border-black rounded-xl font-bold text-sm text-gray-800 hover:bg-red-50 hover:text-red-600 hover:border-red-600 transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(220,38,38,1)]"
                        >
                            <LogOut className="w-4 h-4" />
                            Cerrar sesión
                        </button>
                    </div>
                </aside>

                {/* Overlay for mobile */}
                {isSidebarOpen && (
                    <div
                        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                        onClick={() => setIsSidebarOpen(false)}
                    />
                )}

                {/* Main content */}
                <main className="flex-1 lg:ml-64 p-4 lg:p-8 min-h-screen pt-20 lg:pt-8">
                    <div className="max-w-6xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    )
}
