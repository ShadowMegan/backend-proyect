const { z } = require("zod");

const productoSchema = z.object({
  nombre: z.string().trim().min(3, "Mínimo 3 caracteres"),
  precio: z.number().positive("Debe ser mayor a 0"),
  stock: z.number().int().min(0).default(0),
  fecha: z.string().refine((value) => !Number.isNaN(Date.parse(value)), "Fecha inválida"),
  categoriaId: z.number().int().positive().optional(),
});

module.exports = { productoSchema };