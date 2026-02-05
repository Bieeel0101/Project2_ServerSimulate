import { useEffect, useState } from "react";
import { getKeys, requestKey, failKey } from "../api";

export default function Dashboard() {
  const [data, setData] = useState({ keys: [], backups: [] });

  async function load() {
    const res = await getKeys();
    setData(res);
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>🔑 Key Pool Manager</h1>

      <button
        onClick={async () => {
          await requestKey();
          load();
        }}
      >
        Solicitar Chave
      </button>

      <button
        onClick={async () => {
          await failKey();
          load();
        }}
      >
        Simular Falha
      </button>

      <h2>Chaves</h2>
      {data.keys.map((k) => (
        <div key={k.id}>
          {k.name} — <b>{k.status}</b>
        </div>
      ))}

      <h2>Backups</h2>
      {data.backups.map((b) => (
        <div key={b.id}>
          Backup {b.id} — <b>{b.status}</b>
        </div>
      ))}
    </div>
  );
}
