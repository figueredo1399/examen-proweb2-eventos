import { useState } from 'react'
import axios from 'axios';
import EventoCard from './components/EventoCard';
import { useEffect } from 'react';


function App() {
  const [eventos, setEventos] = useState([]);

  const fetchEventos = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/eventos');
      setEventos(res.data);
    } catch (error) {
      console.error('error', error);
    }

  };
  //Error corregido, se cerraba el App antes. } 
  useEffect(() => {
    fetchEventos();
  }, []);

  return (
    <div className='min-h-screem bg gray-100 py-10 px-4'>
      <h1 className='text-4xl font-extrabold text-center text-gray-800 mb-10'>
        Eventos
      </h1>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>{/*responsivo 1c en celu, 2 tablet, 3 pc */}

        {eventos.map(evento => (
          <EventoCard
            key={evento.id}
            evento={evento}
            recargar={fetchEventos}
          />
        ))}
      </div>
    </div>
  ); //faltaba cierre del return- corregido
}

export default App;
