const { z } = require("zod");

const pedidoSchema = z.object({
  codigo: z.string().trim().min(3, "Mínimo 3 caracteres"),
  total: z.number().positive("Debe ser mayor a 0"),
  estado: z.string().trim().min(2, "Mínimo 2 caracteres"),
});

module.exports = { pedidoSchema };