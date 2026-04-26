const express = require("express");
const router = express.Router();
const {
  listarClientes,
  buscarCliente,
  adicionarCliente,
  atualizarCadastro,
  deletarCadastro
} = require("../controllers/clientesController");
const autenticar = require("../middlewares/autenticar");

router.get("/", listarClientes);
router.get("/:id", buscarCliente);
router.post("/", autenticar, adicionarCliente);
router.put("/:id", autenticar, atualizarCadastro);
router.delete("/:id", autenticar, deletarCadastro);
/*router.post("/", adicionarCliente);
router.put("/:id", atualizarCadastro);
router.delete("/:id", deletarCadastro);*/

module.exports = router;