function Hero(){
    return(
        <section className="relative max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-3 gap-6">
  
            <div className="flex flex-col justify-center bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
                Hoodies urbanos, <span className="text-blue-600">comodidad premium</span>
                </h1>
                <p className="mt-4 text-gray-600">
                Diseños minimalistas con acabados de alta calidad. Hechos para moverte, trabajar y vivir con estilo.
                </p>
                <div className="mt-6 flex gap-3">
                <a href="search.html" className="px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700">Comprar ahora</a>
                <a href="#" className="px-6 py-3 rounded-xl border hover:bg-gray-50">Ver colecciones</a>
                </div>
            </div>

            <div className="grid grid-rows-2 gap-6">

                <div className="rounded-2xl bg-blue-100 flex items-center justify-center p-6 shadow">
                <h2 className="text-xl font-semibold text-blue-900">Nuevas Colecciones</h2>
                </div>

                <div className="rounded-2xl bg-gray-100 flex items-center justify-center p-6 shadow">
                <h2 className="text-xl font-semibold text-gray-900">Ofertas Especiales</h2>
                </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow relative">
                <img alt="Hoodie destacado" className="w-full h-full object-cover"
                    src="https://images.unsplash.com/photo-1548883354-7622d99a12f5?q=80&w=1200&auto=format&fit=crop"/>
                <div className="absolute bottom-4 left-4 bg-white/80 px-4 py-2 rounded-lg shadow text-sm font-medium text-gray-800">
                Bestseller 🔥
                </div>
            </div>
        </section>
    )
}

export default Hero