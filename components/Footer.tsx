import Link from 'next/link';

function Footer(){
    return(
        <footer className="bg-black text-white">
            <div className="max-w-7xl mx-auto px-4 py-10 grid sm:grid-cols-3 gap-8">
            <div>
                <h4 className="font-bold text-lg">ORVYN</h4>
                <p className="text-gray-400 mt-2">Más allá del origen</p>
            </div>
            <div>
                <h5 className="font-semibold">Enlaces</h5>
                <ul className="mt-2 space-y-2 text-gray-300">
                <li><a className="hover:text-white" href="index.html">Inicio</a></li>
                <li><a className="hover:text-white" href="search.html">Buscar</a></li>
                <li><Link href="faq" className="hover:text-white">FAQ</Link></li>
                <li><a className="hover:text-white" href="#">Términos</a></li>
                </ul>
            </div>
            <div>
                <h5 className="font-semibold">Contacto</h5>
                <p className="text-gray-300 mt-2">hola@ztrivail.com</p>
            </div>
            </div>
            <div className="border-t border-white/10">
            <p className="max-w-7xl mx-auto px-4 py-4 text-sm text-gray-400">© 2026 ORVYN TEXTILES. Todos los derechos reservados.</p>
            </div>
        </footer>
    )
}

export default Footer