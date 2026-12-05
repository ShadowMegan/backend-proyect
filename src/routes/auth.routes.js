const router = require("express").Router();
const validar = require("../middlewares/validar");
const auth = require("../middlewares/auth");
const { registroSchema, loginSchema } = require("../schemas/auth.schema");
const ctrl = require("../controllers/auth.controller");

router.post("/register", validar(registroSchema), ctrl.registrar);
router.post("/login", validar(loginSchema), ctrl.login);
router.get("/perfil", auth, ctrl.perfil);

module.exports = router;