require("dotenv/config");

const express = require("express");
const swaggerUi = require("swagger-ui-express");
const { definitions, controllers } = require("./src/controllers/crud.controllers");

const app = express();
const PORT = process.env.PORT || 3000;
const recordDateExample = "2026-12-03T10:00:00.000Z";
const MIN_INT32 = -2147483648;
const MAX_INT32 = 2147483647;
const authRoutes = require("./src/routes/auth.routes");

function openApiField(field) {
  const fieldType = {
    string: { type: "string" },
    float: { type: "number", format: "float" },
    integer: { type: "integer", minimum: MIN_INT32, maximum: MAX_INT32 },
    dateTime: { type: "string", format: "date-time" },
  }[field.type];

  return { ...fieldType, example: field.example };
}

function recordExample(definition) {
  const example = { id: 1 };
  for (const [field, fieldDefinition] of Object.entries(definition.fields)) {
    example[field] = fieldDefinition.example;
  }
  example.createdAt = recordDateExample;
  return example;
}

function errorResponse(description) {
  return {
    description,
    content: {
      "application/json": {
        schema: { $ref: "#/components/schemas/ErrorResponse" },
        example: { error: description },
      },
    },
  };
}

const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "API del proyecto",
    version: "1.0.0",
    description: "API REST para administrar los registros del proyecto.",
  },
  servers: [{ url: "http://localhost:3000", description: "Servidor local" }],
  tags: [
    { name: "General", description: "Rutas generales" },
    { name: "Categoria", description: "Administración de categorías" },
    { name: "Cliente", description: "Administración de clientes" },
    { name: "Pedido", description: "Administración de pedidos" },
    { name: "Producto", description: "Administración de productos" },
    { name: "Proveedor", description: "Administración de proveedores" },
    { name: "Resena", description: "Administración de reseñas" },
  ],
  paths: {
    "/api/saludo": {
      get: {
        tags: ["General"],
        summary: "Devuelve un saludo",
        responses: {
          200: {
            description: "Devuelve un saludo correctamente",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: { mensaje: { type: "string", example: "Hola desde el servidor" } },
                },
              },
            },
          },
        },
      },
    },
    "/api/yo": {
      get: {
        tags: ["General"],
        summary: "Devuelve tu nombre y carrera",
        responses: {
          200: {
            description: "Datos personales obtenidos correctamente",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    nombre: { type: "string", example: "Leo Steep Pacho Lopez" },
                    carrera: { type: "string", example: "Ingeniería en Software" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/edad/{anio}": {
      get: {
        tags: ["General"],
        summary: "Calcula tu edad",
        parameters: [
          {
            name: "anio",
            in: "path",
            required: true,
            description: "Año de nacimiento",
            schema: { type: "integer", example: 2005 },
          },
        ],
        responses: {
          200: {
            description: "Edad calculada correctamente",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    anioNacimiento: { type: "integer", example: 2005 },
                    edad: { type: "integer", example: 21 },
                  },
                },
              },
            },
          },
          400: errorResponse("Año de nacimiento inválido."),
        },
      },
    },
  },
  components: {
    schemas: {
      ErrorResponse: {
        type: "object",
        properties: { error: { type: "string", example: "Registro no encontrado." } },
      },
    },
  },
};

for (const [resource, definition] of Object.entries(definitions)) {
  const collectionPath = `/api/${resource}`;
  const itemPath = `${collectionPath}/{id}`;
  const inputProperties = Object.fromEntries(
    Object.entries(definition.fields).map(([field, value]) => [field, openApiField(value)]),
  );
  const inputExample = Object.fromEntries(
    Object.entries(definition.fields).map(([field, value]) => [field, value.example]),
  );
  const outputExample = recordExample(definition);
  const inputSchemaName = `${resource}Input`;
  const updateSchemaName = `${resource}Update`;
  const recordSchemaName = `${resource}Record`;
  const recordProperties = {
    id: { type: "integer", minimum: 1, maximum: MAX_INT32, example: 1, readOnly: true },
    ...inputProperties,
    createdAt: {
      type: "string",
      format: "date-time",
      example: recordDateExample,
      readOnly: true,
    },
  };

  swaggerDocument.components.schemas[inputSchemaName] = {
    type: "object",
    required: Object.keys(definition.fields),
    additionalProperties: false,
    properties: inputProperties,
  };
  swaggerDocument.components.schemas[updateSchemaName] = {
    type: "object",
    minProperties: 1,
    additionalProperties: false,
    properties: inputProperties,
  };
  swaggerDocument.components.schemas[recordSchemaName] = {
    type: "object",
    required: ["id", ...Object.keys(definition.fields), "createdAt"],
    properties: recordProperties,
  };

  const listParameters = [
    {
      name: "page",
      in: "query",
      required: false,
      description: "Número de página",
      schema: { type: "integer", minimum: 1, example: 1 },
    },
    {
      name: "limit",
      in: "query",
      required: false,
      description: "Cantidad de registros por página",
      schema: { type: "integer", minimum: 1, maximum: 50, example: 10 },
    },
    {
      name: "nombre",
      in: "query",
      required: false,
      description: "Filtrar por nombre",
      schema: { type: "string", example: "Laptop" },
    },
  ];

  if (resource === "productos") {
    listParameters.push({
      name: "categoriaId",
      in: "query",
      required: false,
      description: "Filtrar por ID de categoría",
      schema: { type: "integer", minimum: 1, example: 1 },
    });
  }

  swaggerDocument.paths[collectionPath] = {
    get: {
      tags: [definition.tag],
      summary: `Lista ${resource}`,
      parameters: listParameters,
      responses: {
        200: {
          description: "Lista obtenida correctamente.",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  data: {
                    type: "array",
                    items: { $ref: `#/components/schemas/${recordSchemaName}` },
                  },
                  meta: {
                    type: "object",
                    properties: {
                      page: { type: "integer", example: 1 },
                      limit: { type: "integer", example: 10 },
                      total: { type: "integer", example: 1 },
                      totalPages: { type: "integer", example: 1 },
                    },
                  },
                },
              },
              example: {
                data: [outputExample],
                meta: { page: 1, limit: 10, total: 1, totalPages: 1 },
              },
            },
          },
        },
        500: errorResponse("Error interno del servidor."),
      },
    },
    post: {
      tags: [definition.tag],
      summary: `Crea un registro de ${definition.tag}`,
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: { $ref: `#/components/schemas/${inputSchemaName}` },
            example: inputExample,
          },
        },
      },
      responses: {
        201: {
          description: "Registro creado correctamente.",
          content: {
            "application/json": {
              schema: { $ref: `#/components/schemas/${recordSchemaName}` },
              example: outputExample,
            },
          },
        },
        400: errorResponse("El cuerpo enviado no coincide con el modelo."),
        500: errorResponse("Error interno del servidor."),
      },
    },
  };

  swaggerDocument.paths[itemPath] = {
    get: {
      tags: [definition.tag],
      summary: `Obtiene un registro de ${definition.tag} por id`,
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: { type: "integer", minimum: 1, maximum: MAX_INT32, example: 1 },
        },
      ],
      responses: {
        200: {
          description: "Registro encontrado.",
          content: {
            "application/json": {
              schema: { $ref: `#/components/schemas/${recordSchemaName}` },
              example: outputExample,
            },
          },
        },
        400: errorResponse("El id debe ser un entero positivo."),
        404: errorResponse("Registro no encontrado."),
        500: errorResponse("Error interno del servidor."),
      },
    },
    put: {
      tags: [definition.tag],
      summary: `Actualiza campos de un registro de ${definition.tag} por id`,
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: { type: "integer", minimum: 1, maximum: MAX_INT32, example: 1 },
        },
      ],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: { $ref: `#/components/schemas/${updateSchemaName}` },
            example: inputExample,
          },
        },
      },
      responses: {
        200: {
          description: "Registro actualizado correctamente.",
          content: {
            "application/json": {
              schema: { $ref: `#/components/schemas/${recordSchemaName}` },
              example: outputExample,
            },
          },
        },
        400: errorResponse("El cuerpo o el id enviados no son válidos."),
        404: errorResponse("Registro no encontrado."),
        500: errorResponse("Error interno del servidor."),
      },
    },
    delete: {
      tags: [definition.tag],
      summary: `Elimina un registro de ${definition.tag} por id`,
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: { type: "integer", minimum: 1, maximum: MAX_INT32, example: 1 },
        },
      ],
      responses: {
        200: {
          description: "Registro eliminado correctamente.",
          content: {
            "application/json": {
              schema: { $ref: `#/components/schemas/${recordSchemaName}` },
              example: outputExample,
            },
          },
        },
        400: errorResponse("El id debe ser un entero positivo."),
        404: errorResponse("Registro no encontrado."),
        500: errorResponse("Error interno del servidor."),
      },
    },
  };
}

app.use(express.json());

app.get("/api/saludo", (req, res) => {
  res.json({ mensaje: "Hola desde el servidor" });
});

app.get("/api/yo", (req, res) => {
  res.json({ nombre: "Leo Steep Pacho Lopez", carrera: "Ingeniería en Software" });
});

app.get("/api/edad/:anio", (req, res) => {
  const anioActual = new Date().getFullYear();
  const anio = Number(req.params.anio);
  if (!Number.isInteger(anio) || anio < 1900 || anio > anioActual) {
    return res.status(400).json({ error: "Año inválido" });
  }
  return res.json({
    anioNacimiento: anio,
    edad: anioActual - anio,
  });
});

app.use("/api/productos", require("./src/routes/productos.routes"));
app.use("/api/categorias", require("./src/routes/categorias.routes"));
app.use("/api/clientes", require("./src/routes/clientes.routes"));
app.use("/api/pedidos", require("./src/routes/pedidos.routes"));
app.use("/api/proveedores", require("./src/routes/proveedores.routes"));
app.use("/api/resenas", require("./src/routes/resenas.routes"));
app.use("/api/auth", authRoutes);

for (const [resource, controller] of Object.entries(controllers)) {
  if (resource === "productos") {
    continue;
  }
  if (["categorias", "clientes", "pedidos", "proveedores", "resenas"].includes(resource)) {
    continue;
  }
  const collectionPath = `/api/${resource}`;
  app.get(collectionPath, controller.list);
  app.get(`${collectionPath}/:id`, controller.getById);
  app.post(collectionPath, controller.create);
  app.put(`${collectionPath}/:id`, controller.update);
  app.delete(`${collectionPath}/:id`, controller.remove);
}

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ error: "El cuerpo JSON no es válido." });
  }
  console.error(error);
  return res.status(500).json({ error: "Error interno del servidor." });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});