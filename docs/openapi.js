module.exports = {
  openapi: "3.0.0",
  info: {
    title: "API Productos y Categorías",
    version: "1.0.0",
    description: "Backend Developer Web - SENATI Pucallpa",
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Servidor local",
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
  },
  paths: {
    "/api/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Inicia sesión y devuelve un token JWT",
        description:
          "Público. Devuelve el token con el rol del usuario para usar en Authorize.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "password"],
                properties: {
                  email: { type: "string", example: "test@mail.com" },
                  password: { type: "string", example: "Password123!" },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Login exitoso, devuelve el token" },
          400: { description: "Datos inválidos" },
          401: { description: "Credenciales inválidas" },
        },
      },
    },
    "/api/categorias": {
      get: {
        tags: ["Categorias"],
        summary: "Lista categorías con paginación y filtros",
        description:
          "Público. Devuelve las categorías disponibles y estructura { data, meta }.",
        parameters: [
          {
            name: "page",
            in: "query",
            required: false,
            description: "Número de página (por defecto 1)",
            schema: { type: "integer", example: 1 },
          },
          {
            name: "limit",
            in: "query",
            required: false,
            description: "Cantidad por página (máx. 50, por defecto 10)",
            schema: { type: "integer", example: 10 },
          },
          {
            name: "nombre",
            in: "query",
            required: false,
            description: "Busca coincidencias parciales por nombre",
            schema: { type: "string", example: "Laptop" },
          },
        ],
        responses: {
          200: { description: "Listado de categorías obtenido correctamente" },
          500: { description: "Error interno del servidor" },
        },
      },
      post: {
        tags: ["Categorias"],
        summary: "Crea una nueva categoría",
        description: "Requiere token válido (usuario o admin).",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["nombre"],
                properties: {
                  nombre: { type: "string", example: "Ropa" },
                  descripcion: {
                    type: "string",
                    example: "Prendas y accesorios",
                  },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Categoría creada correctamente" },
          400: { description: "Datos inválidos" },
          401: { description: "Token faltante o inválido" },
          500: { description: "Error interno del servidor" },
        },
      },
    },
    "/api/categorias/{id}": {
      get: {
        tags: ["Categorias"],
        summary: "Obtiene un registro de Categoría por id",
        description: "Público. Devuelve la categoría con sus productos relacionados.",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "ID de la categoría",
            schema: { type: "integer", example: 1 },
          },
        ],
        responses: {
          200: { description: "Registro encontrado." },
          400: { description: "El id debe ser un entero positivo." },
          404: { description: "Registro no encontrado." },
          500: { description: "Error interno del servidor" },
        },
      },
      put: {
        tags: ["Categorias"],
        summary: "Reemplaza/actualiza una categoría por ID",
        description: "Requiere token válido.",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "ID de la categoría",
            schema: { type: "integer", example: 1 },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["nombre"],
                properties: {
                  nombre: { type: "string", example: "Laptops" },
                  descripcion: {
                    type: "string",
                    example: "Equipos portátiles gaming",
                  },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Categoría actualizada correctamente" },
          400: { description: "Datos inválidos" },
          401: { description: "Token faltante o inválido" },
          404: { description: "Registro no encontrado." },
          500: { description: "Error interno del servidor" },
        },
      },
      patch: {
        tags: ["Categorias"],
        summary: "Actualiza parcialmente una categoría por ID",
        description: "Requiere token válido.",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "ID de la categoría",
            schema: { type: "integer", example: 1 },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  nombre: { type: "string", example: "Laptops" },
                  descripcion: {
                    type: "string",
                    example: "Equipos portátiles gaming",
                  },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Categoría actualizada parcialmente" },
          400: { description: "Datos inválidos" },
          401: { description: "Token faltante o inválido" },
          404: { description: "Registro no encontrado." },
          500: { description: "Error interno del servidor" },
        },
      },
      delete: {
        tags: ["Categorias"],
        summary: "Elimina una categoría por ID",
        description: "Requiere token válido.",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "ID de la categoría",
            schema: { type: "integer", example: 1 },
          },
        ],
        responses: {
          200: { description: "Categoría eliminada correctamente" },
          400: { description: "El id debe ser un entero positivo." },
          401: { description: "Token faltante o inválido" },
          404: { description: "Registro no encontrado." },
          500: { description: "Error interno del servidor" },
        },
      },
    },
    "/api/productos": {
      get: {
        tags: ["Productos"],
        summary: "Lista productos con paginación y filtros",
        description:
          "Público. Incluye categoría relacionada y devuelve estructura { data, meta }.",
        parameters: [
          {
            name: "page",
            in: "query",
            required: false,
            description: "Número de página (por defecto 1)",
            schema: { type: "integer", example: 1 },
          },
          {
            name: "limit",
            in: "query",
            required: false,
            description: "Cantidad por página (máx. 50, por defecto 10)",
            schema: { type: "integer", example: 10 },
          },
          {
            name: "categoriaId",
            in: "query",
            required: false,
            description: "Filtra por ID de categoría",
            schema: { type: "integer", example: 1 },
          },
          {
            name: "nombre",
            in: "query",
            required: false,
            description: "Busca coincidencias parciales por nombre",
            schema: { type: "string", example: "Casaca" },
          },
        ],
        responses: {
          200: { description: "Listado paginado devuelto correctamente" },
          500: { description: "Error interno del servidor" },
        },
      },
      post: {
        tags: ["Productos"],
        summary: "Crea un nuevo producto",
        description: "Requiere token válido (usuario o admin).",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: [
                  "nombre",
                  "precio",
                  "stock",
                  "fecha",
                  "categoriaId",
                ],
                properties: {
                  nombre: { type: "string", example: "Casaca" },
                  precio: { type: "number", format: "float", example: 120 },
                  stock: { type: "integer", example: 5 },
                  fecha: {
                    type: "string",
                    format: "date",
                    example: "2026-12-10",
                  },
                  categoriaId: { type: "integer", example: 1 },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Producto creado correctamente" },
          400: { description: "Datos inválidos o categoría inexistente" },
          401: { description: "Token faltante o inválido" },
          500: { description: "Error interno del servidor" },
        },
      },
    },
    "/api/productos/{id}": {
      put: {
        tags: ["Productos"],
        summary: "Reemplaza/actualiza un producto por ID",
        description: "Requiere token válido y rol admin.",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "ID del producto",
            schema: { type: "integer", example: 1 },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: [
                  "nombre",
                  "precio",
                  "stock",
                  "fecha",
                  "categoriaId",
                ],
                properties: {
                  nombre: { type: "string", example: "Casaca" },
                  precio: { type: "number", format: "float", example: 120 },
                  stock: { type: "integer", example: 5 },
                  fecha: {
                    type: "string",
                    format: "date",
                    example: "2026-12-10",
                  },
                  categoriaId: { type: "integer", example: 1 },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Producto actualizado correctamente" },
          400: { description: "Datos inválidos o categoría inexistente" },
          401: { description: "Token faltante o inválido" },
          403: { description: "No tienes permiso (solo admin)" },
          404: { description: "Producto no encontrado" },
        },
      },
      patch: {
        tags: ["Productos"],
        summary: "Actualiza parcialmente un producto por ID",
        description: "Requiere token válido y rol admin.",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "ID del producto",
            schema: { type: "integer", example: 1 },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  nombre: { type: "string", example: "Casaca Térmica" },
                  precio: { type: "number", format: "float", example: 135 },
                  stock: { type: "integer", example: 8 },
                  fecha: {
                    type: "string",
                    format: "date",
                    example: "2026-12-10",
                  },
                  categoriaId: { type: "integer", example: 1 },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Producto actualizado parcialmente" },
          400: { description: "Datos inválidos o categoría inexistente" },
          401: { description: "Token faltante o inválido" },
          403: { description: "No tienes permiso (solo admin)" },
          404: { description: "Producto no encontrado" },
        },
      },
      delete: {
        tags: ["Productos"],
        summary: "Elimina un producto por ID",
        description: "Requiere token válido y rol admin.",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "ID del producto",
            schema: { type: "integer", example: 1 },
          },
        ],
        responses: {
          204: { description: "Producto eliminado correctamente" },
          401: { description: "Token faltante o inválido" },
          403: { description: "No tienes permiso (solo admin)" },
          404: { description: "Producto no encontrado" },
        },
      },
    },
  },
};