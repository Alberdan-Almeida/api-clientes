require("dotenv").config();
const express = require("express");
const app = express();
app.use(express.json());

const clientesRoutes = require("./src/routes/clientes");
app.use("/clientes", clientesRoutes);

const authRoutes = require("./src/routes/auth");
app.use("/auth", authRoutes);

app.get('/', (req, res) => {res.send("Home")});


app.listen(3000, (req, res) => {console.log("funcionando!!")});