function Contacto(){
    return(
        <>
        <section className="bg-blue-50 py-14 text-center">
            <h2 className="text-4xl font-bold text-gray-900">Contacto Comercial y Legal</h2>
            <p className="mt-2 text-gray-600">¿Quieres hacer negocios con nosotros? Escríbenos y hablemos de oportunidades, colaboraciones o consultas legales.</p>
        </section>

        <section className="max-w-5xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-10">
            <div className="space-y-6">
                <div>
                    <h3 className="text-2xl font-semibold text-blue-600">Alianzas y propuestas comerciales</h3>
                    <p className="text-gray-600 mt-2">Estamos abiertos a colaboraciones con marcas, distribuidores y proyectos que compartan nuestra visión de moda urbana premium.</p>
                </div>
                <div>
                    <h3 className="text-2xl font-semibold text-blue-600">Consultas legales y prensa</h3>
                    <p className="text-gray-600 mt-2">Para temas relacionados con aspectos legales, derechos de marca o medios de comunicación, contáctanos directamente a través de los canales oficiales.</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl shadow-sm">
                    <h4 className="text-xl font-bold mb-3">Datos de contacto</h4>
                    <ul className="space-y-2 text-gray-700">
                        <li><span className="font-semibold">Correo comercial:</span> negocios@ztrivail.com</li>
                        <li><span className="font-semibold">Correo legal:</span> legal@ztrivail.com</li>
                        <li><span className="font-semibold">Teléfono:</span> +57 300 000 0000</li>
                        <li><span className="font-semibold">Oficinas:</span> Bogotá, Colombia</li>
                    </ul>
                </div>
            </div>

            <div className="bg-white shadow-lg rounded-2xl p-6 border">
                <h3 className="text-2xl font-semibold mb-4">Envíanos tu propuesta</h3>
                <form className="space-y-4">
                    <input type="text" placeholder="Nombre completo" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"/>
                    <input type="email" placeholder="Correo electrónico" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"/>
                    <input type="text" placeholder="Empresa / Organización" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"/>
                    <select className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600">
                        <option selected disabled>Tipo de propuesta</option>
                        <option>Alianza comercial</option>
                        <option>Distribución</option>
                        <option>Prensa / Medios</option>
                        <option>Consulta legal</option>
                        <option>Otro</option>
                    </select>
                    <textarea rows={5} placeholder="Escribe tu mensaje..." className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"></textarea>
                    <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">Enviar propuesta</button>
                </form>
            </div>
        </section>
        </>
    )
}

export default Contacto