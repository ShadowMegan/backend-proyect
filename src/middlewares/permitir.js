// middlewares/permitir.js
const permitir = (...rolesPermitidos) => {
  return (req, res, next) => {
    if (!req.usuario || !rolesPermitidos.includes(req.usuario.rol)) {
      return res.status(403).json({
        error: "No tienes permisos para realizar esta acción",
      });
    }
    next();
  };
};

module.exports = permitir;