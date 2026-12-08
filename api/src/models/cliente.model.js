import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Cliente = sequelize.define("Cliente", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  cantidadEntradas: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  eventoId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});
export default Cliente;
