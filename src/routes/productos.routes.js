const express = require("express");
const { Router } = express;
const router = Router();
const ctrl = require("../controllers/productos.controllers");
const validar = require("../middlewares/validar");
const { productoSchema } = require("../schemas/producto.schema");

router.get("/", ctrl.listar);
router.post("/", validar(productoSchema), ctrl.crear);
router.put("/:id", validar(productoSchema), ctrl.actualizar);
router.patch("/:id", validar(productoSchema.partial()), ctrl.actualizar);
router.delete("/:id", ctrl.eliminar);

module.exports = router;