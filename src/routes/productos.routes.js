const express = require("express");
const { Router } = express;
const router = Router();
const ctrl = require("../controllers/productos.controllers");
const validar = require("../middlewares/validar");
const { productoSchema } = require("../schemas/producto.schema");
const auth = require("../middlewares/auth");
const permitir = require("../middlewares/permitir");

router.get("/", ctrl.listar); // público
router.post("/", auth, validar(productoSchema), ctrl.crear); // protegido
router.put("/:id", auth, permitir("admin"), validar(productoSchema), ctrl.actualizar); // solo admin
router.patch("/:id", auth, permitir("admin"), validar(productoSchema.partial()), ctrl.actualizar); // solo admin
router.delete("/:id", auth, permitir("admin"), ctrl.eliminar); // solo admin
router.get("/:id", ctrl.obtener); // público

module.exports = router;