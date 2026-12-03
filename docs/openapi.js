module.exports = {
  openapi: "3.0.0",
  info: {
    title: "Mi primera API",
    version: "1.0.0",
    description: "Backend Developer Web - SENATI Pucallpa"
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Servidor local"
    }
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
                  properties: {
                    mensaje: { type: "string", example: "Hola desde el servidor" }
                  }
                }
              }
            }
          }
        }
      }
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
                    carrera: { type: "string", example: "Ingeniería en Software" }
                  }
                }
              }
            }
          }
        }
      }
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
            schema: {
              type: "integer"
            }
          }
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
                    edad: { type: "integer", example: 21 }
                  }
                }
              }
            }
          },
          400: {
            description: "Año de nacimiento inválido"
          }
        }
      }
    },
    "/api/productos": {
      post: {
        tags: ["CRUD"],
        summary: "Crea un nuevo producto",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["nombre", "precio", "stock", "fecha"],
                properties: {
                  nombre: { type: "string", example: "Parlante JBL Go 3" },
                  precio: { type: "number", format: "float", example: 159.9 },
                  stock: { type: "integer", example: 12 },
                  fecha: {
                    type: "string",
                    format: "date-time",
                    example: "2026-12-03T10:00:00Z"
                  }
                }
              }
            }
          }
        },
        responses: {
          201: {
            description: "Producto creado correctamente",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["id", "nombre", "precio", "stock", "fecha", "createdAt"],
                  properties: {
                    id: { type: "integer", example: 1 },
                    nombre: { type: "string", example: "Parlante JBL Go 3" },
                    precio: { type: "number", format: "float", example: 159.9 },
                    stock: { type: "integer", example: 12 },
                    fecha: { type: "string", format: "date-time" },
                    createdAt: { type: "string", format: "date-time" }
                  }
                }
              }
            }
          },
          400: {
            description: "Error en los datos enviados"
          },
          500: {
            description: "Error interno del servidor"
          }
        }
      }
    }
  }
};