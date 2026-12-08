import "dotenv/config";
import express from "express";
import cors from "cors";
import sequelize from "./config/database.js";
import "./models/index.js";
import routes from "./routes/routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/api", routes);

sequelize
  .authenticate()
  .then(async () => {
    console.log("Conexión establecida con base de datos 👌✅👍");

    sequelize.sync({ alter: true });

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Error de conexión❌😶:", error.message);
  });
