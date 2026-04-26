const jwt = require("jsonwebtoken");

const SECRET = "segredo123";

const autenticar = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ mensagem: "Token não fornecido" });
  }

  try {
    const dados = jwt.verify(token, SECRET);
    req.usuario = dados;
    next();
  } catch {
    return res.status(401).json({ mensagem: "Token inválido" });
  }
};

module.exports = autenticar;