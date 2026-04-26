const { Pool } = require("pg");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});
const SECRET = process.env.JWT_SECRET;

const registrar = async (req, res) => {
  const { email, senha } = req.body;
  const hash = await bcrypt.hash(senha, 10);
  const resultado = await pool.query(
    'INSERT INTO usuarios (email, senha) VALUES ($1, $2) RETURNING id, email',
    [email, hash]
  );
  res.json(resultado.rows[0]);
};

const login = async (req, res) => {
  const { email, senha } = req.body;
  const resultado = await pool.query(
    'SELECT * FROM usuarios WHERE email = $1',
    [email]
  );

  if (resultado.rows.length === 0) {
    return res.status(401).json({ mensagem: "Email ou senha inválidos" });
  }

  const usuario = resultado.rows[0];
  const senhaCorreta = await bcrypt.compare(senha, usuario.senha);

  if (!senhaCorreta) {
    return res.status(401).json({ mensagem: "Email ou senha inválidos" });
  }

  const token = jwt.sign({ id: usuario.id }, SECRET, { expiresIn: "1d" });
  res.json({ token });
};

module.exports = { registrar, login };