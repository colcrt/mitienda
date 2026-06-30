"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { userRegister, type RegisterFormData } from "../../lib/userRegister"

export default function Registro() {
    const [isSuccess, setIsSuccess] = useState(false)
    const [globalError, setGlobalError] = useState<string | null>(null)

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting }
    } = useForm<RegisterFormData>({
        defaultValues: {
            fullName: "",
            email: "",
            countryCode: "+57",
            phone: "",
            password: "",
            confirmPassword: "",
            acceptTerms: false,
            newsletter: false
        }
    });

    const onSubmit = async (data: RegisterFormData) => {
        setIsSuccess(false)
        setGlobalError(null)
        
        const response = await userRegister(data);

        if (!response.success && response.errors) {
            // Mapeamos los errores del servidor a los campos correspondientes de react-hook-form
            Object.entries(response.errors).forEach(([field, message]) => {
                if (field === "global") {
                    setGlobalError(message);
                } else {
                    setError(field as keyof RegisterFormData, {
                        type: "server",
                        message: message
                    });
                }
            });
            return;
        }

        console.log("Usuario creado correctamente")
        setIsSuccess(true)
    };

    return (
        <div className="bg-gray-50 flex items-center justify-center min-h-screen py-10">
            <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full">
                <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">Crea tu cuenta</h1>

                {globalError && (
                    <div className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm border border-red-200">
                        {globalError}
                    </div>
                )}

                {isSuccess && (
                    <div className="bg-green-50 text-green-600 p-3 rounded mb-4 text-sm border border-green-200">
                        Registro completado con éxito. Revisa tu correo.
                    </div>
                )}

                <form className="space-y-6" onSubmit={handleSubmit(onSubmit)} noValidate>
                    {/* Nombre completo */}
                    <div>
                        <label className="block mb-2 font-medium">Nombre completo</label>
                        <input 
                            {...register("fullName")}
                            placeholder="Tu nombre" 
                            className="border p-3 rounded w-full"
                        />
                        {errors.fullName && (
                            <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
                        )}
                    </div>

                    {/* Correo electrónico */}
                    <div>
                        <label className="block mb-2 font-medium">Correo electrónico</label>
                        <input
                            type="email"
                            {...register("email")}
                            placeholder="tucorreo@email.com" 
                            className="border p-3 rounded w-full"
                        />
                        {errors.email && (
                            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                        )}
                    </div>

                    {/* Teléfono */}
                    <div>
                        <label className="block mb-2 font-medium">Teléfono</label>
                        <div className="flex gap-2">
                            <select 
                                {...register("countryCode")}
                                className="border p-4 rounded bg-white"
                            >
                                <option value="+57">+57</option>
                                <option value="+34">+34</option>
                                <option value="+1">+1</option>
                            </select>

                            <div className="w-full">
                                <input
                                    type="tel"
                                    {...register("phone")}
                                    placeholder="300 123 4567" 
                                    className="border p-3 rounded w-full"
                                />
                            </div>
                        </div>
                        {errors.phone && (
                            <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                        )}
                    </div>

                    {/* Contraseña */}
                    <div>
                        <label className="block mb-2 font-medium">Contraseña</label>
                        <input 
                            type="password" 
                            {...register("password")}
                            placeholder="********" 
                            className="border p-3 rounded w-full"
                        />
                        {errors.password && (
                            <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                        )}
                    </div>

                    {/* Confirmar contraseña */}
                    <div>
                        <label className="block mb-2 font-medium">Confirmar contraseña</label>
                        <input 
                            type="password" 
                            {...register("confirmPassword")}
                            placeholder="********" 
                            className="border p-3 rounded w-full"
                        />
                        {errors.confirmPassword && (
                            <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>
                        )}
                    </div>

                    {/* Checkboxes */}
                    <div className="space-y-2 mt-4">
                        <div>
                            <div className="flex items-center gap-2">
                                <input 
                                    type="checkbox" 
                                    id="acceptTerms"
                                    {...register("acceptTerms")}
                                />
                                <label htmlFor="acceptTerms">
                                    Acepto los <a href="/terminos" className="text-blue-600 hover:underline">términos & condiciones</a>
                                </label>
                            </div>
                            {errors.acceptTerms && (
                                <p className="text-red-500 text-sm mt-1">{errors.acceptTerms.message}</p>
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            <input 
                                type="checkbox" 
                                id="newsletter"
                                {...register("newsletter")} 
                            />
                            <label htmlFor="newsletter">Quiero recibir ofertas y novedades</label>
                        </div>
                    </div>

                    {/* Botón de envío */}
                    <button 
                        type="submit" 
                        disabled={isSubmitting || isSuccess}
                        className={`w-full text-white py-3 rounded-lg transition-colors duration-300 ${
                            isSuccess 
                                ? "bg-green-600" 
                                : "bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400"
                        }`}
                    >
                        {isSubmitting ? "Registrando..." : isSuccess ? "Cuenta creada" : "Registrarse"}
                    </button>
                </form>
            </div>
        </div>
    )
}
