const { controllers } = require("./crud.controllers");

module.exports = {
  ...controllers.productos,
  crear: controllers.productos.create,
};
