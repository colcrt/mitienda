"use server"

import { z } from "zod";
import { serverClients } from "./supabase/server";

// 1. El esquema de Zod ahora vive en el servidor
const registerSchema = z.object({
    fullName: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
    email: z.string().email({ message: "El correo electrónico no es válido" }),
    countryCode: z.string(),
    phone: z.string().min(7, "El teléfono debe tener al menos 7 dígitos"),
    password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
    confirmPassword: z.string(),
    acceptTerms: z.boolean().refine((val) => val === true, {
         message: "Debes aceptar los términos y condiciones" 
    }),
    newsletter: z.boolean()
}).refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"]
});

export type RegisterFormData = z.infer<typeof registerSchema>;

export const userRegister = async (data: RegisterFormData) => {
  // 2. Validación de Zod en el servidor
  const result = registerSchema.safeParse(data);

  if (!result.success) {
    // Formateamos los errores de Zod para mapearlos fácilmente en el cliente
    const fieldErrors: Record<string, string> = {};
    result.error.issues.forEach((issues) => {
      const fieldName = issues.path[0]
      if (fieldName) {
        fieldErrors[fieldName.toString()] = issues.message;
      }
    });
    return { success: false, errors: fieldErrors };
  }

  // 3. Instancia del cliente de Supabase del servidor
  const supabase = await serverClients(); 

  const { data: authData, error: authError } = await supabase.auth.signUp({
    email: result.data.email,
    password: result.data.password,
    options: {
      data: {
        full_name: result.data.fullName,
        country_code: result.data.countryCode,
        phone: result.data.phone,
        newsletter: result.data.newsletter
      }
    }
  });

  if (authError) {
    return { success: false, errors: { global: authError.message } };
  }

  return { success: true, data: authData };
};
