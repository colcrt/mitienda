function About(){
    return(
        <>
        <section className="bg-blue-50 py-14">
            <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold text-gray-900">Nuestra historia</h2>
            <p className="mt-4 text-gray-600">En <span className="font-semibold">Ztrivail</span> creemos en la unión entre comodidad, estilo urbano y calidad premium. Nacimos con el objetivo de crear <span className="text-blue-600">hoodies versátiles</span> que acompañen tu día a día.</p>
            </div>
        </section>

        <section className="max-w-5xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-10 items-center">
            <div>
            <img src="https://images.unsplash.com/photo-1598032895096-781b9f1b308d?q=80&w=800&auto=format&fit=crop" className="rounded-2xl shadow-md" alt="Nuestro equipo"/>
            </div>
            <div>
            <h3 className="text-2xl font-bold mb-4">Nuestra misión</h3>
            <p className="text-gray-600 mb-4">Diseñar productos de moda urbana que mezclen minimalismo, durabilidad y confort. Apostamos por materiales de calidad y procesos responsables.</p>
            <h3 className="text-2xl font-bold mb-4">Nuestros valores</h3>
            <ul className="space-y-2 text-gray-600 list-disc list-inside">
                <li>Calidad y comodidad premium</li>
                <li>Diseños modernos y atemporales</li>
                <li>Compromiso con la sostenibilidad</li>
                <li>Conexión real con nuestra comunidad</li>
            </ul>
            </div>
        </section>
        </>
    )
}

export default About