const BASE_URL = import.meta.env.VITE_API_URL;

// POST data register
export async function register(data) {
  const respon = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  const isiBalasan = await respon.json();

  if (!respon.ok) throw new Error(isiBalasan.pesan);
  return isiBalasan;
}

// POST data login
export async function login(data) {
  const respon = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const isiBalasan = await respon.json();

  if (!respon.ok) throw new Error(isiBalasan.pesan);
  return isiBalasan;
}
