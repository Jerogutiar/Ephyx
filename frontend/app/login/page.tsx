"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Eye, EyeOff, LogIn, ArrowLeft, Loader2, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import * as api from "@/lib/api"

export default function LoginPage() {
    const [isLogin, setIsLogin] = useState(true)
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [fullName, setFullName] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const router = useRouter()

    const resetForm = () => {
        setEmail("")
        setPassword("")
        setFullName("")
        setConfirmPassword("")
        setError("")
    }

    const toggleMode = () => {
        resetForm()
        setIsLogin(!isLogin)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")

        if (!isLogin && password !== confirmPassword) {
            setError("Las contraseñas no coinciden")
            return
        }

        setIsLoading(true)

        try {
            if (isLogin) {
                const response = await api.login(email, password)
                localStorage.setItem("token", response.token)
                localStorage.setItem("userEmail", response.email)
                localStorage.setItem("isAdmin", response.isAdmin ? "true" : "false")
            } else {
                await api.register(email, password)
                const response = await api.login(email, password)
                localStorage.setItem("token", response.token)
                localStorage.setItem("userEmail", response.email)
                localStorage.setItem("isAdmin", "false")
            }

            await new Promise(resolve => setTimeout(resolve, 1500))
            router.push("/dashboard")
        } catch {
            setIsLoading(false)
            setError(isLogin
                ? "Credenciales incorrectas. Intenta de nuevo."
                : "Error al crear la cuenta. El correo ya puede estar registrado."
            )
        }
    }

    return (
        <main className="min-h-screen bg-[#FFC224] flex items-center justify-center p-4">
            {/* Decorative elements */}
            <div className="absolute top-10 left-10 w-20 h-20 bg-[#FF6B7A] border-4 border-black rounded-full hidden md:block"></div>
            <div className="absolute bottom-10 right-10 w-16 h-16 bg-[#2F81F7] border-4 border-black rounded-xl hidden md:block"></div>
            <div className="absolute top-1/4 right-20 w-12 h-12 bg-[#6366F1] border-4 border-black rounded-lg rotate-45 hidden lg:block"></div>

            <div className="w-full max-w-md">
                {/* Back link */}
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-black font-bold mb-6 hover:opacity-70 transition-opacity"
                >
                    <ArrowLeft className="w-5 h-5" />
                    Volver al inicio
                </Link>

                {/* Card */}
                <div className="bg-white border-4 border-black rounded-3xl p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
                    {/* Logo */}
                    <div className="flex justify-center mb-6">
                        <div className="w-24 h-24 bg-[#FDB927] border-4 border-black rounded-full overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                            <Image
                                src="/images/design-mode/63407fbdc2d4ac5270385fd4_home-he.png"
                                alt="Ephyx"
                                width={96}
                                height={96}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Tab buttons */}
                    <div className="flex mb-6 bg-gray-100 border-3 border-black rounded-xl p-1">
                        <button
                            type="button"
                            onClick={() => !isLoading && toggleMode()}
                            className={`flex-1 py-3 px-4 rounded-lg font-bold text-sm transition-all duration-300 ${isLogin
                                ? "bg-black text-white shadow-md"
                                : "bg-transparent text-gray-600 hover:text-black"
                                }`}
                            disabled={isLoading}
                        >
                            Iniciar sesión
                        </button>
                        <button
                            type="button"
                            onClick={() => !isLoading && toggleMode()}
                            className={`flex-1 py-3 px-4 rounded-lg font-bold text-sm transition-all duration-300 ${!isLogin
                                ? "bg-black text-white shadow-md"
                                : "bg-transparent text-gray-600 hover:text-black"
                                }`}
                            disabled={isLoading}
                        >
                            Registrarse
                        </button>
                    </div>

                    {/* Title */}
                    <div className="text-center mb-6">
                        <h1 className="text-2xl font-bold text-black mb-2 transition-all duration-300">
                            {isLogin ? (
                                <>Bienvenido a <span className="bg-[#2F81F7] text-white px-2 py-1">Ephyx</span></>
                            ) : (
                                <>Únete a <span className="bg-[#FF6B7A] text-white px-2 py-1">Ephyx</span></>
                            )}
                        </h1>
                        <p className="text-gray-600 font-medium text-sm">
                            {isLogin
                                ? "Ingresa a tu cuenta para continuar aprendiendo"
                                : "Crea tu cuenta y comienza a aprender hoy"
                            }
                        </p>
                    </div>

                    {/* Error message */}
                    {error && (
                        <div className="bg-[#FF6B7A] border-3 border-black rounded-xl p-3 mb-4 text-center animate-shake">
                            <p className="text-white font-semibold text-sm">{error}</p>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Name field - only for register */}
                        <div
                            className={`transition-all duration-300 ease-in-out overflow-hidden ${!isLogin ? "max-h-24 opacity-100" : "max-h-0 opacity-0"
                                }`}
                        >
                            <label className="block text-sm font-bold text-black mb-2">
                                Nombre completo
                            </label>
                            <Input
                                type="text"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                placeholder="Jerónimo Gutiérrez"
                                required={!isLogin}
                                disabled={isLoading || isLogin}
                                className="border-3 border-black rounded-xl h-12 px-4 text-base font-medium placeholder:text-gray-400 text-black"
                            />
                        </div>

                        {/* Email field */}
                        <div>
                            <label className="block text-sm font-bold text-black mb-2">
                                Correo electrónico
                            </label>
                            <Input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="tu@email.com"
                                required
                                disabled={isLoading}
                                className="border-3 border-black rounded-xl h-12 px-4 text-base font-medium placeholder:text-gray-400 text-black"
                            />
                        </div>

                        {/* Password field */}
                        <div>
                            <label className="block text-sm font-bold text-black mb-2">
                                Contraseña
                            </label>
                            <div className="relative">
                                <Input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                    disabled={isLoading}
                                    className="border-3 border-black rounded-xl h-12 px-4 pr-12 text-base font-medium placeholder:text-gray-400 text-black"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black transition-colors"
                                    disabled={isLoading}
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        {/* Confirm password - only for register */}
                        <div
                            className={`transition-all duration-300 ease-in-out overflow-hidden ${!isLogin ? "max-h-24 opacity-100" : "max-h-0 opacity-0"
                                }`}
                        >
                            <label className="block text-sm font-bold text-black mb-2">
                                Confirmar contraseña
                            </label>
                            <Input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="••••••••"
                                required={!isLogin}
                                disabled={isLoading || isLogin}
                                className="border-3 border-black rounded-xl h-12 px-4 text-base font-medium placeholder:text-gray-400 text-black"
                            />
                        </div>

                        {/* Submit button */}
                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-black text-white hover:bg-gray-800 hover:scale-[1.02] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] active:scale-[0.98] transition-all duration-200 border-3 border-black rounded-xl h-12 text-base font-bold disabled:opacity-70 disabled:cursor-not-allowed mt-6"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                    {isLogin ? "Ingresando..." : "Creando cuenta..."}
                                </>
                            ) : isLogin ? (
                                <>
                                    <LogIn className="w-5 h-5 mr-2" />
                                    Iniciar sesión
                                </>
                            ) : (
                                <>
                                    <UserPlus className="w-5 h-5 mr-2" />
                                    Crear cuenta
                                </>
                            )}
                        </Button>
                    </form>

                    {/* Toggle link */}
                    <div className="mt-6 text-center">
                        <button
                            type="button"
                            onClick={toggleMode}
                            disabled={isLoading}
                            className="text-sm font-medium text-gray-600 hover:text-black transition-colors disabled:opacity-50"
                        >
                            {isLogin
                                ? "¿No tienes cuenta? Regístrate gratis"
                                : "¿Ya tienes cuenta? Inicia sesión"
                            }
                        </button>
                    </div>
                </div>

                {/* Footer */}
                <p className="text-center text-black font-medium mt-6 text-sm">
                    © 2025 Ephyx - Aprende sin límites
                </p>
            </div>
        </main>
    )
}
