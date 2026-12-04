const { z } = require("zod");

const proveedorSchema = z.object({
  empresa: z.string().trim().min(2, "Mínimo 2 caracteres"),
  pais: z.string().trim().min(2, "Mínimo 2 caracteres"),
  contacto: z.string().trim().min(4, "Mínimo 4 caracteres"),
});

module.exports = { proveedorSchema };