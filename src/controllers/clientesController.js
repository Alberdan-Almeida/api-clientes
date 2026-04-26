const {Pool} = require("pg");
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

/*const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});*/ //connectionString e DATABASE_URL, que é o formato do Railway. Localmente precisamos das variáveis separadas:

const listarClientes = async (req, res) => {
  const resultado = await pool.query('SELECT * FROM clientes');
  res.json(resultado.rows);
};

const buscarCliente = async (req, res) => {
  const id = Number(req.params.id);
  const resultado = await pool.query('SELECT * FROM clientes WHERE id = $1', [id]);
  if (resultado.rows.length === 0) {
    return res.status(404).json({ mensagem: "Cliente não encontrado" });
  }
  res.json(resultado.rows[0]);
};

const adicionarCliente = async (req, res) => {
  const { nome, email, telefone } = req.body;
  const resultado = await pool.query(
    'INSERT INTO clientes (nome, email, telefone) VALUES ($1, $2, $3) RETURNING *',
    [nome, email, telefone]
  );
  res.json(resultado.rows[0]);
};

const atualizarCadastro = async (req, res) => {
  const id = Number(req.params.id);
  const { nome, email, telefone } = req.body;
  const resultado = await pool.query(
    'UPDATE clientes SET nome = $1, email = $2, telefone = $3 WHERE id = $4 RETURNING *',
    [nome, email, telefone, id]
  );
  if (resultado.rows.length === 0) {
    return res.status(404).json({ mensagem: "Cliente não encontrado" });
  }
  res.json(resultado.rows[0]);
};

const deletarCadastro = async (req, res) => {
  const id = Number(req.params.id);
  const resultado = await pool.query(
    'DELETE FROM clientes WHERE id = $1 RETURNING *',
    [id]
  );
  if (resultado.rows.length === 0) {
    return res.status(404).json({ mensagem: "Cliente não encontrado" });
  }
  res.json({ mensagem: "Cliente removido com sucesso" });
};

module.exports = {
  listarClientes,
  buscarCliente,
  adicionarCliente,
  atualizarCadastro,
  deletarCadastro
};