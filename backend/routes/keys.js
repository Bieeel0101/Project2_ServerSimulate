const express = require("express");
const router = express.Router();
const service = require("../services/keyService");

// 📊 Ver estado das chaves
router.get("/", (req, res) => {
  res.json(service.getAll());
});

// 🔑 Solicitar chave
router.post("/request", (req, res) => {
  const key = service.requestKey();
  if (!key) return res.status(400).json({ msg: "Sem chaves disponíveis" });
  res.json(key);
});

// 💥 Simular falha
router.post("/fail", (req, res) => {
  const result = service.failRandomKey();
  if (!result)
    return res.status(400).json({ msg: "Nenhuma chave ativa para falhar" });
  res.json(result);
});

module.exports = router;
