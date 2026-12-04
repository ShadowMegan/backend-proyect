const express = require("express");
const { Router } = express;
const router = Router();
const { controllers } = require("../controllers/crud.controllers");
const validar = require("../middlewares/validar");
const { resenaSchema } = require("../schemas/resena.schema");

const ctrl = controllers.resenas;

router.get("/", ctrl.list);
router.post("/", validar(resenaSchema), ctrl.create);
router.put("/:id", validar(resenaSchema), ctrl.update);
router.patch("/:id", validar(resenaSchema.partial()), ctrl.update);
router.delete("/:id", ctrl.remove);

module.exports = router;