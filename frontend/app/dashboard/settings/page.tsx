"use client"

import { useState, useEffect } from "react"
import { Settings, User, Bell, Moon, Globe, Shield, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function SettingsPage() {
    const [userName, setUserName] = useState("")
    const [userEmail, setUserEmail] = useState("")
    const [notifications, setNotifications] = useState(true)
    const [darkMode, setDarkMode] = useState(false)
    const [language, setLanguage] = useState("es")
    const [saved, setSaved] = useState(false)

    useEffect(() => {
        const email = localStorage.getItem("userEmail") || ""
        const name = email.split("@")[0] || "Usuario"
        setUserEmail(email)
        setUserName(name.charAt(0).toUpperCase() + name.slice(1))
    }, [])

    const handleSave = () => {
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
    }

    const SettingToggle = ({ value, onChange, label, description, icon: Icon }: any) => (
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white border-2 border-black rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                </div>
                <div>
                    <p className="font-bold">{label}</p>
                    <p className="text-sm text-gray-500">{description}</p>
                </div>
            </div>
            <button
                onClick={() => onChange(!value)}
                className={`w-14 h-8 rounded-full border-2 border-black transition-all relative ${value ? 'bg-[#22C55E]' : 'bg-gray-300'
                    }`}
            >
                <div className={`w-6 h-6 bg-white border-2 border-black rounded-full absolute top-0.5 transition-all ${value ? 'right-0.5' : 'left-0.5'
                    }`} />
            </button>
        </div>
    )

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-black mb-2">Configuración</h1>
                <p className="text-gray-600">Personaliza tu experiencia de aprendizaje</p>
            </div>

            <div className="space-y-6">
                {/* Profile Section */}
                <div className="bg-white border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                    <div className="flex items-center gap-3 mb-6">
                        <User className="w-6 h-6" />
                        <h3 className="text-xl font-black">Perfil</h3>
                    </div>

                    <div className="flex items-center gap-6 mb-6">
                        <div className="w-20 h-20 bg-gradient-to-br from-[#6366F1] to-[#2F81F7] border-4 border-black rounded-full flex items-center justify-center text-white font-black text-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                            {userName.charAt(0)}
                        </div>
                        <div>
                            <p className="font-black text-xl">{userName}</p>
                            <p className="text-gray-500">{userEmail}</p>
                            <p className="text-sm text-[#6366F1] font-bold">Nivel 3 • 350 puntos</p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold mb-2">Nombre</label>
                            <Input
                                value={userName}
                                onChange={(e) => setUserName(e.target.value)}
                                className="border-3 border-black rounded-xl h-12"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold mb-2">Email</label>
                            <Input
                                value={userEmail}
                                onChange={(e) => setUserEmail(e.target.value)}
                                className="border-3 border-black rounded-xl h-12"
                            />
                        </div>
                    </div>
                </div>

                {/* Preferences */}
                <div className="bg-white border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                    <div className="flex items-center gap-3 mb-6">
                        <Settings className="w-6 h-6" />
                        <h3 className="text-xl font-black">Preferencias</h3>
                    </div>

                    <div className="space-y-4">
                        <SettingToggle
                            value={notifications}
                            onChange={setNotifications}
                            label="Notificaciones"
                            description="Recibe recordatorios y actualizaciones"
                            icon={Bell}
                        />
                        <SettingToggle
                            value={darkMode}
                            onChange={setDarkMode}
                            label="Modo oscuro"
                            description="Cambia la apariencia de la interfaz"
                            icon={Moon}
                        />

                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-white border-2 border-black rounded-lg flex items-center justify-center">
                                    <Globe className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-bold">Idioma</p>
                                    <p className="text-sm text-gray-500">Selecciona tu idioma preferido</p>
                                </div>
                            </div>
                            <select
                                value={language}
                                onChange={(e) => setLanguage(e.target.value)}
                                className="border-2 border-black rounded-lg px-4 py-2 font-semibold bg-white"
                            >
                                <option value="es">Español</option>
                                <option value="en">English</option>
                                <option value="pt">Português</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Security */}
                <div className="bg-white border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                    <div className="flex items-center gap-3 mb-6">
                        <Shield className="w-6 h-6" />
                        <h3 className="text-xl font-black">Seguridad</h3>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-bold mb-2">Contraseña actual</label>
                            <Input
                                type="password"
                                placeholder="••••••••"
                                className="border-3 border-black rounded-xl h-12"
                            />
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold mb-2">Nueva contraseña</label>
                                <Input
                                    type="password"
                                    placeholder="••••••••"
                                    className="border-3 border-black rounded-xl h-12"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2">Confirmar contraseña</label>
                                <Input
                                    type="password"
                                    placeholder="••••••••"
                                    className="border-3 border-black rounded-xl h-12"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Save Button */}
                <Button
                    onClick={handleSave}
                    className={`w-full h-14 border-4 border-black rounded-2xl font-black text-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all ${saved
                            ? 'bg-[#22C55E] text-white'
                            : 'bg-black text-white hover:bg-[#6366F1]'
                        }`}
                >
                    <Save className="w-5 h-5 mr-2" />
                    {saved ? '¡Guardado!' : 'Guardar cambios'}
                </Button>
            </div>
        </div>
    )
}
