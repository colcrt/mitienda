function Cart(){
    return(
        <main className="max-w-7xl mx-auto px-4 py-10">
            <h2 className="text-2xl font-bold mb-6">Tu Carrito</h2>
            <div className="space-y-6">

            <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg shadow">
                <div className="flex items-center space-x-4">
                <img src="https://via.placeholder.com/100x120" alt="Hoodie" className="rounded"/>
                <div>
                    <h3 className="font-semibold">Hoodie Azul</h3>
                    <p className="text-gray-500">$120.000</p>
                </div>
                </div>
                <div className="flex items-center space-x-4">
                <input type="number" value="#" min="1" className="w-16 border rounded text-center"/>
                <p className="font-semibold">$120.000</p>
                </div>
            </div>

            <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg shadow">
                <div className="flex items-center space-x-4">
                <img src="https://via.placeholder.com/100x120" alt="Hoodie" className="rounded"/>
                <div>
                    <h3 className="font-semibold">Hoodie Negro</h3>
                    <p className="text-gray-500">$135.000</p>
                </div>
                </div>
                <div className="flex items-center space-x-4">
                <input type="number" value="2" min="1" className="w-16 border rounded text-center"/>
                <p className="font-semibold">$270.000</p>
                </div>
            </div>
            </div>

            <div className="mt-8 text-right">
            <p className="text-lg font-semibold">Subtotal: $390.000</p>
            <button className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700">
                Finalizar compra
            </button>
            </div>
        </main>
    )
}

export default Cart