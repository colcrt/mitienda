"use client"

import LogoutButton from "./_components/LogoutButton"

function DashboardUser(){

    return(
        <main className="max-w-7xl mx-auto py-8 px-4 grid grid-cols-1 md:grid-cols-4 gap-6">
    
            <aside className="bg-white shadow-md rounded-lg p-4 space-y-4 h-fit md:sticky md:top-24">
                <h2 className="font-semibold text-lg">Mi cuenta</h2>
                <nav className="flex flex-col space-y-2">
                    <button className="text-left px-3 py-2 rounded hover:bg-blue-100" data-section="perfil">👤 Perfil</button>
                    <button className="text-left px-3 py-2 rounded hover:bg-blue-100" data-section="pedidos">📦 Pedidos</button>
                    <button className="text-left px-3 py-2 rounded hover:bg-blue-100" data-section="direcciones">🏠 Direcciones</button>
                    <button className="text-left px-3 py-2 rounded hover:bg-blue-100" data-section="favoritos">❤️ Favoritos</button>
                    <button className="text-left px-3 py-2 rounded hover:bg-blue-100" data-section="tickets">🎫 Tickets de soporte</button>
                    <button className="text-left px-3 py-2 rounded hover:bg-blue-100" data-section="config">⚙️ Configuración</button>
                    
                    <LogoutButton />
                </nav>
            </aside>

            <section className="md:col-span-3 bg-white shadow-md rounded-lg p-6" id="content">
                <h2 className="text-xl font-semibold mb-4">Bienvenido a tu cuenta</h2>
                <p>Selecciona una opción en el menú lateral para ver la información de tu perfil, pedidos, direcciones, favoritos o crear un ticket de soporte.</p>
            </section>
        </main>
    )
}

export default DashboardUser
