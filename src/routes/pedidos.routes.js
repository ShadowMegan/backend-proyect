const express = require("express");
const { Router } = express;
const router = Router();
const { controllers } = require("../controllers/crud.controllers");
const validar = require("../middlewares/validar");
const { pedidoSchema } = require("../schemas/pedido.schema");

const ctrl = controllers.pedidos;

router.get("/", ctrl.list);
router.post("/", validar(pedidoSchema), ctrl.create);
router.put("/:id", validar(pedidoSchema), ctrl.update);
router.patch("/:id", validar(pedidoSchema.partial()), ctrl.update);
router.delete("/:id", ctrl.remove);

module.exports = router;