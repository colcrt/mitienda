function CheckOut(){
    return(
        <main className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">

            <section className="lg:col-span-2 space-y-8">

            <div className="bg-gray-50 p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold mb-4">¿Ya tienes cuenta?</h2>
                <p className="mb-4">Inicia sesión para usar tus datos guardados y agilizar la compra.</p>
                <a href="login.html" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                Iniciar sesión
                </a>
            </div>

            <div>
                <h2 className="text-2xl font-bold mb-4">Primera vez comprando</h2>
                <p className="mb-6 text-gray-600">Completa tus datos para continuar con tu pedido.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input type="text" placeholder="Nombre completo" className="border p-3 rounded w-full"/>
                    <input type="email" placeholder="Correo electrónico" className="border p-3 rounded w-full"/>
                    <input type="text" placeholder="Dirección" className="border p-3 rounded w-full md:col-span-2"/>
                    <input type="text" placeholder="Ciudad" className="border p-3 rounded w-full"/>
                    <input type="text" placeholder="Teléfono" className="border p-3 rounded w-full"/>
                </div>

                <div className="mt-6">
                <h3 className="font-semibold mb-2">Método de envío</h3>
                <select className="border p-3 rounded w-full">
                    <option>Envío estándar - $10.000 (3-5 días)</option>
                    <option>Envío rápido - $20.000 (1-2 días)</option>
                </select>
                </div>

                <div className="mt-6">
                <h3 className="font-semibold mb-2">Método de pago</h3>
                <div className="space-y-3">
                    <label className="flex items-center space-x-2">
                    <input type="radio" name="pago" checked/>
                    <span>Tarjeta de crédito/débito</span>
                    </label>
                    <label className="flex items-center space-x-2">
                    <input type="radio" name="pago"/>
                    <span>PayPal</span>
                    </label>
                    <label className="flex items-center space-x-2">
                    <input type="radio" name="pago"/>
                    <span>Contraentrega</span>
                    </label>
                </div>
                </div>

                <div className="mt-6">
                <h3 className="font-semibold mb-2">Detalles de tarjeta</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input type="text" placeholder="Número de tarjeta" className="border p-3 rounded w-full md:col-span-2"/>
                    <input type="text" placeholder="MM/AA" className="border p-3 rounded w-full"/>
                    <input type="text" placeholder="CVC" className="border p-3 rounded w-full"/>
                </div>
                </div>
            </div>
            </section>

            <aside className="bg-gray-50 p-6 rounded-lg shadow-lg">
                <h2 className="text-xl font-bold mb-6">Resumen de tu compra</h2>
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                    <p>Hoodie Azul (x1)</p>
                    <p className="font-semibold">$120.000</p>
                    </div>
                    <div className="flex justify-between items-center">
                    <p>Hoodie Negro (x2)</p>
                    <p className="font-semibold">$270.000</p>
                    </div>
                </div>
                <div className="border-t mt-6 pt-4 space-y-2">
                    <div className="flex justify-between">
                    <p>Subtotal</p>
                    <p>$390.000</p>
                    </div>
                    <div className="flex justify-between">
                    <p>Envío</p>
                    <p>$10.000</p>
                    </div>
                    <div className="flex justify-between font-bold text-lg">
                    <p>Total</p>
                    <p>$400.000</p>
                    </div>
                </div>
                <button className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg shadow hover:bg-blue-700">
                    Confirmar compra
                </button>
            </aside>
        </main>
    )
}

export default CheckOut