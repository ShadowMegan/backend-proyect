const { controllers } = require("./crud.controllers");
const prisma = require("../lib/prisma");

module.exports = {
  ...(controllers?.productos || {}),
  crear: controllers?.productos?.create,
  actualizar: controllers?.productos?.update,
  listar: controllers?.productos?.list,
  eliminar: async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ error: "ID inválido" });
      }
      const existe = await prisma.producto.findUnique({ where: { id } });
      if (!existe) {
        return res.status(404).json({ error: "Producto no encontrado" });
      }
      const eliminado = await prisma.producto.delete({ where: { id } });
return res.status(204).json({ mensaje: "Producto eliminado", eliminado });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  },
  obtener: async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ error: "ID inválido" });
      }
      const producto = await prisma.producto.findUnique({
        where: { id },
      });
      if (!producto) {
        return res.status(404).json({ error: "Producto no encontrado" });
      }
      return res.status(200).json(producto);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  },
};