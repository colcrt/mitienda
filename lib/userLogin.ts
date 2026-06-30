"use server";

import { z } from "zod";
import { serverClients } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

const loginSchema = z.object({
  email: z.email("Correo inválido"),
  password: z.string().min(1, "La contraseña es obligatoria"),
});

export async function userLogin(prevState: any, formData: FormData) {
  const rawData = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const parsed = loginSchema.safeParse(rawData);

  if (!parsed.success) {
    return {
      error: "Datos inválidos",
      issues: z.flattenError(parsed.error).fieldErrors,
      success: false,
    };
  }

  const supabase = await serverClients();

  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    return {
      error: error.message,
      issues: null,
      success: false,
    };
  }

  redirect("/dashboard");
}