const express = require("express");
const { Router } = express;
const router = Router();
const ctrl = require("../controllers/productos.controllers");
const validar = require("../middlewares/validar");
const { productoSchema } = require("../schemas/producto.schema");
const auth = require("../middlewares/auth");

router.get("/", ctrl.listar); // público
router.post("/", auth, validar(productoSchema), ctrl.crear); // protegido
router.put("/:id", auth, validar(productoSchema), ctrl.actualizar); // protegido
router.patch("/:id", auth, validar(productoSchema.partial()), ctrl.actualizar); // protegido
router.delete("/:id", auth, ctrl.eliminar); // protegido

module.exports = router;