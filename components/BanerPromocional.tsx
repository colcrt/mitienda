function BanerPromocional(){
    return(
        <section className="relative w-full my-12">
            <div className="relative bg-blue-600 rounded-lg overflow-hidden shadow-lg">

                <img src="https://via.placeholder.com/1600x400" 
                    alt="Banner Promocional" 
                    className="w-full h-64 object-cover opacity-70"/>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white">Nueva Colección de Hoodies 2025</h2>
                <p className="mt-3 text-lg text-white">Colores vibrantes, diseño minimalista y la comodidad que buscas.</p>
                <a href="#catalogo" 
                    className="mt-5 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold shadow hover:bg-gray-100 transition">
                    Comprar Ahora
                </a>
                </div>
            </div>
        </section>
    )
}

export default BanerPromocional