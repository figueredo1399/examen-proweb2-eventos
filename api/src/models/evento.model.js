import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

//Error, olvidé reemplazar Deporte por Evento, y se creó una tabla Deporte... corregido
const Evento = sequelize.define("Evento", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  cupoTotal: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  imagen: { type: DataTypes.STRING },
});
export default Evento;
