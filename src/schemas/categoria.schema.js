const { z } = require("zod");

const categoriaSchema = z.object({
  nombre: z.string().trim().min(2, "Mínimo 2 caracteres"),
  descripcion: z.string().trim().min(3, "Mínimo 3 caracteres"),
});

module.exports = { categoriaSchema };