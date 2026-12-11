const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const prisma = require("../lib/prisma");

exports.registrar = async (req, res, next) => {
  try {
    const hash = await bcrypt.hash(req.body.password, 10);
    const usuario = await prisma.usuario.create({
      data: { ...req.body, password: hash },
    });
    const { password, ...datos } = usuario;
    res.status(201).json(datos);
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(409).json({ error: "El email ya está registrado" });
    }
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const usuario = await prisma.usuario.findUnique({
      where: { email: req.body.email },
    });
    if (!usuario) {
      return res.status(401).json({ error: "Credenciales inválidas" });
    }

    const ok = await bcrypt.compare(req.body.password, usuario.password);
    if (!ok) {
      return res.status(401).json({ error: "Credenciales inválidas" });
    }

    const token = jwt.sign(
      { id: usuario.id, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: "15d" }
    );

    res.json({ token });
  } catch (err) {
    next(err);
  }
};

exports.perfil = async (req, res, next) => {
  try {
    const usuario = await prisma.usuario.findUnique({
      where: { id: req.usuario.id },
      select: { id: true, nombre: true, email: true, rol: true },
    });
    res.json(usuario);
  } catch (err) {
    next(err);
  }
};