const { controllers } = require("./crud.controllers");

module.exports = {
  ...(controllers?.productos || {}),
  crear: controllers?.productos?.create,
  actualizar: controllers?.productos?.update,
  listar: controllers?.productos?.list,
  eliminar: controllers?.productos?.remove,
};
