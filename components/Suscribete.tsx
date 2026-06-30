function Suscribete(){
    return(
        <section className="bg-blue-50 text-gray-900 py-10">
            <div className="max-w-2xl mx-auto text-center">
                <h3 className="text-2xl font-bold text-blue-900">Suscríbete a nuestro Newsletter</h3>
                <p className="mt-2 text-gray-700">Recibe ofertas exclusivas y novedades directamente en tu correo</p>
                <form className="mt-4 flex flex-col sm:flex-row gap-2">
                <input type="email" placeholder="Tu correo electrónico" 
                        className="flex-1 px-4 py-2 rounded-lg text-gray-800 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"/>
                <button type="submit" 
                        className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition">
                    Suscribirme
                </button>
                </form>
            </div>
        </section>
    )
}

export default Suscribete