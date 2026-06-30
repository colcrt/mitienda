function Faq(){
    return(
        <>
        <section className="bg-blue-50 py-14 text-center">
            <h2 className="text-4xl font-bold text-gray-900">Preguntas frecuentes</h2>
            <p className="mt-2 text-gray-600">Encuentra respuestas rápidas a las dudas más comunes.</p>
        </section>
        <section className="max-w-3xl mx-auto px-4 py-12 space-y-6">
            <div>
                <h3 className="text-xl font-semibold text-blue-600">¿Cómo elijo mi talla?</h3>
                <p className="text-gray-600">Consulta nuestra guía de tallas disponible en cada producto. Si dudas entre dos, te recomendamos elegir la más grande.</p>
            </div>
            <div>
                <h3 className="text-xl font-semibold text-blue-600">¿Qué métodos de pago aceptan?</h3>
                <p className="text-gray-600">Aceptamos tarjetas de crédito, débito, transferencias y pagos contra entrega en ciudades seleccionadas.</p>
            </div>
            <div>
                <h3 className="text-xl font-semibold text-blue-600">¿Hacen envíos internacionales?</h3>
                <p className="text-gray-600">Actualmente enviamos solo dentro del país, pero estamos trabajando para ampliar cobertura.</p>
            </div>
            <div>
                <h3 className="text-xl font-semibold text-blue-600">¿Cuál es su política de cambios y devoluciones?</h3>
                <p className="text-gray-600">Tienes hasta 30 días después de tu compra para cambios o devoluciones, siempre que el producto esté en perfecto estado.</p>
            </div>
        </section>
        </>
    )
}

export default Faq