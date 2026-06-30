"use client";

import { useActionState } from "react";
import { userLogin } from "../../lib/userLogin";

const initialState = {
  error: null,
  issues: null,
  success: false,
};

export default function Login() {
  const [state, action, isPending] = useActionState(userLogin, initialState);
    return (
    <div className="bg-gray-50 flex items-center justify-center min-h-screen py-10">
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Inicia sesión
        </h1>

        <form className="space-y-6" action={action}>
          <div>
            <label className="block mb-2 font-medium">
              Correo electrónico
            </label>

            <input
              name="email"
              type="email"
              placeholder="tucorreo@email.com"
              className="border p-3 rounded w-full"
              required
            />{state?.issues?.email && (
        <p className="text-red-500">{state.issues.email}</p>
      )}
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Contraseña
            </label>

            <input
              name="password"
              type="password"
              placeholder="********"
              className="border p-3 rounded w-full"
              required
            />{state?.issues?.password && (
        <p className="text-red-500">{state.issues.password}</p>
      )}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            {isPending ? "Ingresando..." : "Ingresar"}
          </button>

          {state?.error && (
            <p className="text-red-500 text-sm">
              {state.error}
            </p>
          )}
        </form>

        <p className="text-center mt-6 text-gray-600">
          ¿No tienes cuenta?{" "}
          <a href="/registro" className="text-blue-600 hover:underline">
            Regístrate
          </a>
        </p>
      </div>
    </div>
  );
}