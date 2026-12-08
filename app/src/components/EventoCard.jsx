import { useState } from "react";
import axios from 'axios';

export default function EventoCard({ evento, recargar }) {
    const [nombre, setNombre] = useState('');
    const [cantidad, setCantidad] = useState(1);
    const [error, setError] = useState('');

    // Cálculo dinámico del cupo
    const entradasVendidas = evento.Clientes ? evento.Clientes.reduce((acc, c) => acc + c.cantidadEntradas, 0) : 0;
    const disponible = evento.cupoTotal - entradasVendidas;

    const handleComprar = async (e) => {
        e.preventDefault();
        setError(""); // Corregido: string vacío en lugar de un espacio- antes (" ")
        if (!nombre || cantidad < 1) return;

        try {
            await axios.post(`http://localhost:3000/api/clientes`, {
                //ERROR: evento.evento.id... corregido-- solo evento.id
                eventoId: evento.id,
                nombre: nombre,
                cantidadEntradas: Number(cantidad)
            });
            setNombre('');
            setCantidad(1);
            recargar(); // Actualiza la vista en el componente padre

        } catch (error) {
            setError(error.response?.data?.error || 'error al comprar');
        }

    };
    const handleCancelar = async (clienteId) => {
        try {
            await axios.delete(`http://localhost:3000/api/clientes/${clienteId}`);
            recargar();
        } catch (error) {
            console.error('Error cancelar', error);
        }
    };

    return (
        // Tarjeta blanca con sombra y bordes redondeados (CORREGIDO: rounded-xl, no rounded-xl1)
        <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col">

            <img src={evento.imagen} alt={evento.nombre}
                className="w-full h-48 object-cover"
            />

            <div className="p-5 flex flex-col flex-grow">

                <h2 className="text-xl font-bold text-gray-800 mb-3">
                    {evento.nombre}
                </h2>

                {/* Formulario */}
                <form onSubmit={handleComprar} className="flex flex-col gap-3 mb-4">
                    <input
                        type="text"
                        placeholder="Nombre del cliente"
                        value={nombre} //ERROR: value="nombre" -- debe ser value={nombre}--corregido
                        onChange={e => setNombre(e.target.value)}
                        className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                        type="number"
                        min="1"
                        max={disponible}
                        value={cantidad}
                        onChange={e => setCantidad(e.target.value)}
                        className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {/* Texto del botón y mensaje de Agotado. Le agregué clases */}
                    <button
                        type="submit"
                        disabled={disponible <= 0}
                        className={`p-2 rounded-md font-bold text-white transition-colors 
                            ${disponible <= 0
                                ? 'bg-gray-400 cursor-not-allowed'
                                : 'bg-blue-600 hover:bg-blue-700'}`}
                    >
                        {disponible <= 0 ? "Agotado" : "Comprar"}
                    </button>

                </form>

                {/* Mensaje de error visual */}
                {error && <p className="text-red-500 text-sm mb-4 font-semibold">{error}</p>}

                {/* Lista de Asistentes */}
                <div className="mt-auto border-t border-gray-100 pt-4">
                    <h3 className="text-md font-bold text-gray-700 mb-3">Asistentes:</h3>

                    {/* AGREGADO: Lista de asistentes con botón cancelar, no llegué...agregado!  */}
                    {evento.Clientes && evento.Clientes.length > 0 ? (
                        <ul className="space-y-2">
                            {evento.Clientes.map(cliente => (
                                <li key={cliente.id} className="flex justify-between items-center bg-gray-50 p-2 rounded-md text-sm border border-gray-100">
                                    <span className="text-gray-700">
                                        {cliente.nombre} <span className="text-gray-500">({cliente.cantidadEntradas})</span>
                                    </span>
                                    <button
                                        onClick={() => handleCancelar(cliente.id)}
                                        className="bg-red-100 text-red-600 px-3 py-1 rounded-md text-xs font-bold hover:bg-red-200 transition-colors"
                                    >
                                        Cancelar
                                    </button>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-sm text-gray-500 italic">No hay asistentes aún.</p>
                    )}
                </div>
            </div>
        </div>
    );
}