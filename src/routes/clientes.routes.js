const express = require("express");
const { Router } = express;
const router = Router();
const { controllers } = require("../controllers/crud.controllers");
const validar = require("../middlewares/validar");
const { clienteSchema } = require("../schemas/cliente.schema");

const ctrl = controllers.clientes;

router.get("/", ctrl.list);
router.post("/", validar(clienteSchema), ctrl.create);
router.put("/:id", validar(clienteSchema), ctrl.update);
router.patch("/:id", validar(clienteSchema.partial()), ctrl.update);
router.delete("/:id", ctrl.remove);

module.exports = router;