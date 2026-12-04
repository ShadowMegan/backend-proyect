const express = require("express");
const { Router } = express;
const router = Router();
const { controllers } = require("../controllers/crud.controllers");
const validar = require("../middlewares/validar");
const { proveedorSchema } = require("../schemas/proveedor.schema");

const ctrl = controllers.proveedores;

router.get("/", ctrl.list);
router.post("/", validar(proveedorSchema), ctrl.create);
router.put("/:id", validar(proveedorSchema), ctrl.update);
router.patch("/:id", validar(proveedorSchema.partial()), ctrl.update);
router.delete("/:id", ctrl.remove);

module.exports = router;