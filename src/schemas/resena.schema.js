const { z } = require("zod");

const resenaSchema = z.object({
  autor: z.string().trim().min(2, "Mínimo 2 caracteres"),
  comentario: z.string().trim().min(3, "Mínimo 3 caracteres"),
  estrellas: z.number().int().min(1, "Mínimo 1 estrella").max(5, "Máximo 5 estrellas"),
});

module.exports = { resenaSchema };