function Buscar(){
    return(
        <main className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">

            <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-[92px] space-y-6">
                <div className="border rounded-2xl p-4">
                <h2 className="font-semibold mb-3">Categoría</h2>
                <ul className="space-y-2 text-blue-700">
                    <li><a href="#" className="hover:underline">Todos</a></li>
                    <li><a href="#" className="hover:underline">Hoodies con cierre</a></li>
                    <li><a href="#" className="hover:underline">Hoodies oversize</a></li>
                    <li><a href="#" className="hover:underline">Minimal</a></li>
                </ul>
                </div>

                <div className="border rounded-2xl p-4">
                <h3 className="font-semibold mb-2">Talla</h3>
                <ul className="space-y-2">
                    <li><label className="flex items-center gap-2"><input type="checkbox"/> S</label></li>
                    <li><label className="flex items-center gap-2"><input type="checkbox"/> M</label></li>
                    <li><label className="flex items-center gap-2"><input type="checkbox"/> L</label></li>
                    <li><label className="flex items-center gap-2"><input type="checkbox"/> XL</label></li>
                </ul>
                </div>

                <div className="border rounded-2xl p-4">
                <h3 className="font-semibold mb-2">Color</h3>
                <div className="flex flex-wrap gap-3">
                    <label className="flex items-center gap-2"><input type="checkbox"/> Azul</label>
                    <label className="flex items-center gap-2"><input type="checkbox"/> Negro</label>
                    <label className="flex items-center gap-2"><input type="checkbox"/> Blanco</label>
                    <label className="flex items-center gap-2"><input type="checkbox"/> Gris</label>
                </div>
                </div>

                <div className="border rounded-2xl p-4">
                <h3 className="font-semibold mb-2">Precio</h3>
                <input type="range" min="80000" max="200000" className="w-full"/>
                <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>$80k</span><span>$200k</span>
                </div>
                </div>
            </div>
            </aside>

            <div id="drawer" className="fixed inset-0 z-50 hidden">
            <div id="drawer-backdrop" className="absolute inset-0 bg-black/40"></div>
            <aside className="absolute right-0 top-0 h-full w-80 max-w-[85%] bg-white p-5 shadow-xl translate-x-full transition-transform duration-300"
                    id="drawer-panel">
                <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Filtros</h2>
                <button id="btn-close" className="w-9 h-9 border rounded-lg">✕</button>
                </div>

                <div className="space-y-6 overflow-y-auto h-[calc(100vh-120px)]">
                <div>
                    <h3 className="font-semibold mb-2">Categoría</h3>
                    <ul className="space-y-2">
                    <li><label className="flex items-center gap-2"><input type="radio" name="cat"/> Todos</label></li>
                    <li><label className="flex items-center gap-2"><input type="radio" name="cat"/> Con cierre</label></li>
                    <li><label className="flex items-center gap-2"><input type="radio" name="cat"/> Oversize</label></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-2">Talla</h3>
                    <div className="grid grid-cols-4 gap-2">
                    <label className="border rounded-lg py-2 text-center"><input className="hidden" type="checkbox"/>S</label>
                    <label className="border rounded-lg py-2 text-center">M</label>
                    <label className="border rounded-lg py-2 text-center">L</label>
                    <label className="border rounded-lg py-2 text-center">XL</label>
                    </div>
                </div>

                <div>
                    <h3 className="font-semibold mb-2">Color</h3>
                    <div className="flex gap-3">
                    <span className="w-7 h-7 rounded-full bg-blue-600 border"></span>
                    <span className="w-7 h-7 rounded-full bg-black border"></span>
                    <span className="w-7 h-7 rounded-full bg-white border"></span>
                    <span className="w-7 h-7 rounded-full bg-gray-400 border"></span>
                    </div>
                </div>

                <div>
                    <h3 className="font-semibold mb-2">Precio</h3>
                    <input type="range" min="80000" max="200000" className="w-full"/>
                </div>
                </div>

                <button className="mt-4 w-full py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700">Aplicar filtros</button>
            </aside>
            </div>

            <section className="lg:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm"><strong>1.200+</strong> resultados para <span className="text-blue-600">“hoodie”</span></p>

                <div className="flex items-center gap-2">
                <label className="text-sm text-gray-600">Ordenar por</label>
                <select className="border rounded-lg px-3 py-2">
                    <option>Mejor resultado</option>
                    <option>Menor precio</option>
                    <option>Mayor precio</option>
                    <option>Novedades</option>
                </select>
                <button className="hidden md:inline-block px-3 py-2 rounded-lg border" id="btn-open-filters">Filtros</button>
                </div>
            </div>


            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-6">

                <article className="bg-white border rounded-2xl overflow-hidden hover:shadow-lg transition">
                <div className="relative">
                    <img className="h-56 w-full object-cover" src="https://images.unsplash.com/photo-1520975954732-35dd222996f2?q=80&w=1200&auto=format&fit=crop" alt=""/>
                    <button className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 border">♡</button>
                </div>
                <div className="p-4">
                    <h3 className="font-medium line-clamp-2">Hoodie Essential Azul</h3>
                    <p className="text-gray-600 mt-1">Nuevo · Ztrivail</p>
                    <p className="text-blue-600 font-bold mt-2">$129.900</p>
                    <button className="mt-3 w-full py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700">Agregar al carrito</button>
                </div>
                </article>

                <article className="bg-white border rounded-2xl overflow-hidden hover:shadow-lg transition">
                <img className="h-56 w-full object-cover" src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop" alt=""/>
                <div className="p-4">
                    <h3 className="font-medium line-clamp-2">Hoodie Oversize Negro</h3>
                    <p className="text-gray-600 mt-1">Nuevo · Ztrivail</p>
                    <p className="text-blue-600 font-bold mt-2">$139.000</p>
                    <button className="mt-3 w-full py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700">Agregar al carrito</button>
                </div>
                </article>

                <article className="bg-white border rounded-2xl overflow-hidden hover:shadow-lg transition">
                <img className="h-56 w-full object-cover" src="https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop" alt=""/>
                <div className="p-4">
                    <h3 className="font-medium line-clamp-2">Hoodie Zip Blanco</h3>
                    <p className="text-gray-600 mt-1">Nuevo · Ztrivail</p>
                    <p className="text-blue-600 font-bold mt-2">$149.900</p>
                    <button className="mt-3 w-full py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700">Agregar al carrito</button>
                </div>
                </article>

                <article className="bg-white border rounded-2xl overflow-hidden hover:shadow-lg transition">
                <img className="h-56 w-full object-cover" src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop" alt=""/>
                <div className="p-4">
                    <h3 className="font-medium line-clamp-2">Hoodie Studio Gris</h3>
                    <p className="text-gray-600 mt-1">Nuevo · Ztrivail</p>
                    <p className="text-blue-600 font-bold mt-2">$119.000</p>
                    <button className="mt-3 w-full py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700">Agregar al carrito</button>
                </div>
                </article>
            </div>
            </section>
        </main>
    )
}

export default Buscar