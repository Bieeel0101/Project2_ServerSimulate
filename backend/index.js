const express = require("express");
const cors = require("cors");

const app = express();

// 🔓 Permitir frontend conectar
app.use(cors());
app.use(express.json());

// 📌 Rotas
app.use("/api/keys", require("./routes/keys"));

// 🟢 Start servidor
app.listen(5000, () => {
  console.log("🟢 Servidor KeyPool rodando em http://localhost:5000");
});
