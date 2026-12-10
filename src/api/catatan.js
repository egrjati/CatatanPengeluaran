const BASE_URL = import.meta.env.VITE_API_URL;
import { headersAuth } from "./headerAuth.js";

export async function ambilSemuaCatatan(kategoriId) {
  const url = kategoriId
    ? `${BASE_URL}/pengeluaran?kategoriId=${kategoriId}`
    : `${BASE_URL}/pengeluaran`;

  const respon = await fetch(url, {
    headers: headersAuth(),
  });
  if (!respon.ok) throw new Error("Gagal mengambil data");
  const data = await respon.json();
  return data;
}

export async function tambahCatatan(data) {
  const respon = await fetch(`${BASE_URL}/pengeluaran`, {
    method: "POST",
    headers: headersAuth(),
    body: JSON.stringify(data),
  });
  const isiBalasan = await respon.json();

  if (!respon.ok) throw new Error(isiBalasan.pesan);
  return isiBalasan;
}

export async function editCatatan(id, data) {
  const respon = await fetch(`${BASE_URL}/pengeluaran/${id}`, {
    method: "PUT",
    headers: headersAuth(),
    body: JSON.stringify(data),
  });
  const isiBalasan = await respon.json();

  if (!respon.ok) throw new Error(isiBalasan.pesan);
  return isiBalasan;
}

export async function hapusCatatan(id) {
  const respon = await fetch(`${BASE_URL}/pengeluaran/${id}`, {
    method: "DELETE",
    headers: headersAuth(),
  });
  const isiBalasan = await respon.json();

  if (!respon.ok) throw new Error(isiBalasan.pesan);
  return isiBalasan;
}
