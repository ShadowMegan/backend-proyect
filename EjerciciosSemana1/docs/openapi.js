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
                example: { mensaje: "Hola desde mi API" }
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
                example: {
                  nombre: "Leo Steep Pacho",
                  carrera: "Ingenieria en Software"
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
                example: {
                  anioNacimiento: 2005,
                  edad: 21
                }
              }
            }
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
                  precio: { type: "number", example: 159.9 },
                  stock: { type: "integer", example: 12 },
                  fecha: { type: "string", format: "date-time", example: "2026-12-03T10:00:00" }
                }
              }
            }
          }
        },
        responses: {
          201: {
            description: "Producto creado correctamente"
          },
          400: {
            description: "Error en los datos enviados"
          }
        }
      }
    }
  }
};