import Evento from "./evento.model.js";
import Cliente from "./cliente.model.js";

Evento.hasMany(Cliente, { foreignKey: "eventoId" }); //1-N
Cliente.belongsTo(Evento, { foreignKey: "eventoId" });

export { Evento, Cliente };
