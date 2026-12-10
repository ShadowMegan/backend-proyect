const express = require("express");
const { Router } = express;
const router = Router();
const { controllers } = require("../controllers/crud.controllers");
const validar = require("../middlewares/validar");
const { categoriaSchema } = require("../schemas/categoria.schema");

const ctrl = controllers.categorias;

router.get("/", ctrl.list);
router.get("/:id", ctrl.getById);
router.post("/", validar(categoriaSchema), ctrl.create);
router.put("/:id", validar(categoriaSchema), ctrl.update);
router.patch("/:id", validar(categoriaSchema.partial()), ctrl.update);
router.delete("/:id", ctrl.remove);

module.exports = router;