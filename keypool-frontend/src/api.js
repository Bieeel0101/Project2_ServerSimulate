const API = "http://localhost:5000/api/keys";

export async function getKeys() {
  const res = await fetch(API);
  return res.json();
}

export async function requestKey() {
  const res = await fetch(`${API}/request`, { method: "POST" });
  return res.json();
}

export async function failKey() {
  const res = await fetch(`${API}/fail`, { method: "POST" });
  return res.json();
}
