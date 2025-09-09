const API = import.meta.env.VITE_API_URL;

export async function getAllProducts() {
  const url = `${API}/api/Product?t=${Date.now()}`; // rompe cache
  const res = await fetch(url, {
    cache: "no-store",
    headers: { "Cache-Control": "no-cache" },
  });
  const data = await res.json();
  if (data.codigo !== 200) throw new Error(data.mensaje || "Error obteniendo productos");
  return data.productos;
}

export async function getProductsByFranchise(franchiseId) {
  const url = `${API}/api/Product/by-franchise/${franchiseId}?t=${Date.now()}`;
  const res = await fetch(url, {
    cache: "no-store",
    headers: { "Cache-Control": "no-cache" },
  });
  const data = await res.json();
  if (data.codigo !== 200) throw new Error(data.mensaje || "Error obteniendo productos por franquicia");
  return data.productos;
}


export async function getProductById(id) {
  const res = await fetch(`${API}/api/Product/GetByID/${id}`);
  const data = await res.json();
  if (data.codigo !== 200) throw new Error(data.mensaje || "Producto no encontrado");
  return data.producto;
}

export async function createProduct(payload /* ProductCreateDTO */) {
  const res = await fetch(`${API}/api/Product`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (data.codigo !== 201) throw new Error(data.mensaje || "Error creando producto");
  return data.producto; // ProductDTO
}

export async function updateProduct(id, payload) {
  const res = await fetch(`${API}/api/Product/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (data.codigo !== 200) throw new Error(data.mensaje || "Error actualizando producto");
  return data.producto; // ← usar el DTO retornado por el back
}


export async function deleteProduct(id) {
  const res = await fetch(`${API}/api/Product/${id}`, { method: "DELETE" });
  const data = await res.json();
  if (data.codigo !== 200) throw new Error(data.mensaje || "Error eliminando producto");
  return true;
}
