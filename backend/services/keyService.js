const { v4: uuid } = require("uuid");

// 🔑 Chaves principais
let keys = [
  { id: 1, name: "Key 1", status: "free", holder: null },
  { id: 2, name: "Key 2", status: "free", holder: null },
  { id: 3, name: "Key 3", status: "free", holder: null },
];

// 🧰 Backups
let backups = [
  { id: "1b", main: 1, status: "standby" },
  { id: "2b", main: 2, status: "standby" },
  { id: "3b", main: 3, status: "standby" },
];

// 📤 Retorna estado geral
exports.getAll = () => {
  return { keys, backups };
};

// 🙋 Usuário solicita chave
exports.requestKey = () => {
  const freeKey = keys.find((k) => k.status === "free");
  if (!freeKey) return null;

  freeKey.status = "in-use";
  freeKey.holder = uuid();

  return freeKey;
};

// 💥 Simula falha
exports.failRandomKey = () => {
  const activeKeys = keys.filter((k) => k.status === "in-use");
  if (activeKeys.length === 0) return null;

  const randomKey = activeKeys[Math.floor(Math.random() * activeKeys.length)];
  randomKey.status = "down";

  const backup = backups.find((b) => b.main === randomKey.id);
  backup.status = "backup-active";

  console.log(`🚨 ALERTA: ${randomKey.name} caiu. Backup ativado.`);

  return {
    failed: randomKey,
    backupActivated: backup,
  };
};
