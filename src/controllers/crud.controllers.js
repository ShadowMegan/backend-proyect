const prisma = require("../lib/prisma");
const MAX_INT32 = 2147483647;
const MIN_INT32 = -2147483648;

const definitions = {
  categorias: {
    model: "categoria",
    tag: "Categoria",
    include: { productos: true },
    fields: {
      nombre: { type: "string", example: "Laptops" },
      descripcion: {
        type: "string",
        example: "Equipos portátiles gaming y de alto rendimiento",
      },
    },
  },
  clientes: {
    model: "cliente",
    tag: "Cliente",
    fields: {
      nombre: { type: "string", example: "Carlos Ruiz" },
      correo: { type: "string", example: "carlos@mail.com" },
      telefono: { type: "string", example: "999111222" },
    },
  },
  pedidos: {
    model: "pedido",
    tag: "Pedido",
    fields: {
      codigo: { type: "string", example: "PED-001" },
      total: { type: "float", example: 3500.5 },
      estado: { type: "string", example: "Entregado" },
    },
  },
  productos: {
    model: "producto",
    tag: "Producto",
    notFoundMessage: "Producto no encontrado",
    include: { categoria: true },
    fields: {
      nombre: { type: "string", example: "Laptop Gamer" },
      precio: { type: "float", example: 4500.5 },
      stock: { type: "integer", example: 8 },
      fecha: { type: "dateTime", example: "2026-11-01T14:00:00" },
      categoriaId: { type: "integer", example: 1, optional: true },
    },
  },
  proveedores: {
    model: "proveedor",
    tag: "Proveedor",
    fields: {
      empresa: { type: "string", example: "TechGlobal" },
      pais: { type: "string", example: "EE.UU." },
      contacto: { type: "string", example: "ventas@techglobal.com" },
    },
  },
  resenas: {
    model: "resena",
    tag: "Resena",
    fields: {
      autor: { type: "string", example: "Carlos Ruiz" },
      comentario: { type: "string", example: "Excelente rendimiento y calidad" },
      estrellas: { type: "integer", example: 5 },
    },
  },
};

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 && id <= MAX_INT32 ? id : null;
}

function validateData(definition, body, partial) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "El cuerpo debe ser un objeto JSON." };
  }

  const entries = Object.entries(body);
  if (entries.length === 0) {
    return { error: "Debe enviar al menos un campo." };
  }

  const data = {};
  for (const [field, value] of entries) {
    const fieldDefinition = definition.fields[field];
    if (!fieldDefinition) {
      return { error: `El campo '${field}' no se puede escribir.` };
    }

    switch (fieldDefinition.type) {
      case "string":
        if (typeof value !== "string") {
          return { error: `El campo '${field}' debe ser texto.` };
        }
        data[field] = value;
        break;
      case "float":
        if (typeof value !== "number" || !Number.isFinite(value)) {
          return { error: `El campo '${field}' debe ser un número.` };
        }
        data[field] = value;
        break;
      case "integer":
        if (!Number.isInteger(value) || value < MIN_INT32 || value > MAX_INT32) {
          return { error: `El campo '${field}' debe ser un entero.` };
        }
        data[field] = value;
        break;
      case "dateTime": {
        if (typeof value !== "string" || Number.isNaN(Date.parse(value))) {
          return { error: `El campo '${field}' debe ser una fecha válida.` };
        }
        data[field] = new Date(value);
        break;
      }
      default:
        return { error: `Tipo de campo no soportado: '${field}'.` };
    }
  }

  if (!partial) {
    const missing = Object.keys(definition.fields).filter(
      (field) =>
        !definition.fields[field].optional &&
        !Object.prototype.hasOwnProperty.call(body, field),
    );
    if (missing.length > 0) {
      return { error: `Faltan campos requeridos: ${missing.join(", ")}.` };
    }
  }

return { data };
}

function createCrudController(definition) {
  const model = prisma[definition.model];

  return {
    async list(req, res, next) {
      try {
        const { categoriaId, nombre } = req.query;
        const page = Math.max(1, Number(req.query.page) || 1);
        const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));
        const skip = (page - 1) * limit;

        const where = {
          ...(categoriaId && !Number.isNaN(Number(categoriaId)) && {
            categoriaId: Number(categoriaId),
          }),
          ...(nombre && {
            nombre: { contains: nombre, mode: "insensitive" },
          }),
        };

        const [data, total] = await prisma.$transaction([
          model.findMany({
            where,
            orderBy: { id: "asc" },
            skip,
            take: limit,
            ...(definition.include ? { include: definition.include } : {}),
          }),
          model.count({ where }),
        ]);

        return res.status(200).json({
          data,
          meta: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
          },
        });
      } catch (error) {
        return next(error);
      }
    },

    async getById(req, res, next) {
      const id = parseId(req.params.id);
      if (id === null) {
        return res.status(400).json({ error: "El id debe ser un entero positivo." });
      }

      try {
        const record = await model.findUnique({
          where: { id },
          ...(definition.include ? { include: definition.include } : {}),
        });
        if (!record) {
          return res.status(404).json({ error: "Registro no encontrado." });
        }
        return res.status(200).json(record);
      } catch (error) {
        return next(error);
      }
    },

    async create(req, res, next) {
      const result = validateData(definition, req.body, false);
      if (result.error) {
        return res.status(400).json({ error: result.error });
      }

      try {
        const record = await model.create({ data: result.data });
        return res.status(201).json(record);
      } catch (error) {
        if (error && error.code === "P2003") {
          return res.status(400).json({
            error: "La categoría no existe",
          });
        }
        return next(error);
      }
    },

    async update(req, res, next) {
      const id = parseId(req.params.id);
      if (id === null) {
        return res.status(400).json({ error: "El id debe ser un entero positivo." });
      }

      const result = validateData(definition, req.body, true);
      if (result.error) {
        return res.status(400).json({ error: result.error });
      }

      try {
        const record = await model.update({
          where: { id },
          data: result.data,
        });
        return res.status(200).json(record);
      } catch (error) {
        if (error && error.code === "P2003") {
          return res.status(400).json({
            error: "La categoría no existe",
          });
        }
        if (error && error.code === "P2025") {
          return res.status(404).json({
            error: definition.notFoundMessage || "Registro no encontrado.",
          });
        }
        return next(error);
      }
    },

    async remove(req, res, next) {
      const id = parseId(req.params.id);
      if (id === null) {
        return res.status(400).json({ error: "El id debe ser un entero positivo." });
      }

      try {
        const record = await model.delete({ where: { id } });
        return res.status(200).json(record);
      } catch (error) {
        if (error && error.code === "P2025") {
          return res.status(404).json({
            error: definition.notFoundMessage || "Registro no encontrado.",
          });
        }
        return next(error);
      }
    },
  };
}

const controllers = Object.fromEntries(
  Object.entries(definitions).map(([resource, definition]) => [
    resource,
    createCrudController(definition),
  ]),
);

module.exports = { definitions, controllers };
