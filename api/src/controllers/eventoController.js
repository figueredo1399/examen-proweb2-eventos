import { Evento, Cliente } from "../models/index.js";
//Get 
export const getEventos = async (req, res) => {
  try {
    //Include hace que el JSON devuelva los clientes anidados
    const eventos = await Evento.findAll({ include: [{ model: Cliente }] });
    res.json(eventos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
//post
export const comprarEntrada = async (req, res) => {
    const {eventoId, nombre, cantidadEntradas} = req.body;
    try {
    const evento = await Evento.findByPk(eventoId, {include:[{model:Cliente}]}); //busca evento e incluye clientes.
    if (!evento) return res.status(404).json({error: 'Evento no encontrado'});
    
    const vendidas = evento.Clientes.reduce((acc, cliente)=> acc + cliente.cantidadEntradas,0);
    const disponible = evento.cupoTotal - vendidas; 

    if (cantidadEntradas > disponible){
        return res.status(400).json({error:'no queda cupo'});

    }
    const nuevoCliente = await Cliente.create ({eventoId, nombre, cantidadEntradas});
    res.status(201).json(nuevoCliente);

  } catch (error) {
    console.error("Error al crear usuario:", error);
    res.status(500).json({error:error.message});
  }
};

//delete
export const cancelarCompra = async (req, res) =>{
    try{
      //ERROR: cliente.findByPk en minuscula. -- corregido 
        const cliente= await Cliente.findByPk(req.params.id);
        if (!cliente) return res.status(404).json({error:'cliente no encontrado'});

        await cliente.destroy();//Elimina cliente DB, no es necesario actualizar cupo porque ya se hace en POST
        res.json({mensaje:'compra cancelada!'});

    } catch (error){
        res.status(500).json({error:error.message});
    }
};