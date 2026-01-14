// main.js - helper API functions
const API_BASE = "http://localhost:3000"; // ubah jika backend jalan di port/host lain

async function login(email, password) {
  try {
    const res = await fetch(API_BASE + "/auth/login", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ email, password })
    });
    const j = await res.json();
    if (!res.ok) return j;
    return j;
  } catch (err) {
    return { message: "Terjadi error: " + err.message };
  }
}