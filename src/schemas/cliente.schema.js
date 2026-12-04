const { z } = require("zod");

const clienteSchema = z.object({
  nombre: z.string().trim().min(2, "Mínimo 2 caracteres"),
  correo: z.string().trim().email("Correo inválido"),
  telefono: z.string().trim().min(6, "Mínimo 6 caracteres"),
});

module.exports = { clienteSchema };