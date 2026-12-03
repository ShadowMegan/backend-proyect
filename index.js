const express = require("express");
const swaggerUi = require("swagger-ui-express");
const openapi = require("./docs/openapi.js");
console.log("OPENAPI CARGADO:", openapi);
const productosController = require("./src/controllers/productos.controllers");

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openapi));

app.post("/api/productos", productosController.crear);

app.get("/api/saludo", (req, res) => {
  res.json({ mensaje: "Hola desde el servidor" });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
// nivel 1