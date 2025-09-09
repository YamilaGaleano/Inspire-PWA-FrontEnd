// src/data/franchises.js

// Importante: latitud sur y longitud oeste son negativas.
export const FRANCHISES = {
  "1": {
    id: "1",
    name: "Inspire – Sayago (Principal)",
    lat: -34.832149695514005,  
    lng: -56.21148154047788,
    address: "Bv. José Batlle y Ordóñez 6044, 12000 Montevideo",
    mission: "Ofrecer una experiencia de barbería moderna centrada en el cliente.",
    description:
      "Cortes de precisión, perfilado de barba y asesoría de estilo en el corazón de Sayago."
  },
  "2": {
    id: "2",
    name: "Inspire – Centro",
    lat: -34.905030924189575,  
    lng: -56.181603,
    address: "Guayabos 1572, Montevideo",
    mission: "Elevar tu estilo con técnicas actuales y productos de calidad.",
    description:
      "Ambiente relajado, atención personalizada y horarios extendidos en el Centro."
  }
};

export function getSelectedFranchise(idFromParams) {
  // 1) Param de ruta (si existe y es válido, tiene prioridad)
  if (idFromParams && FRANCHISES[idFromParams]) return FRANCHISES[idFromParams];

  // 2) localStorage.franchiseId
  try {
    const lsId = localStorage.getItem("franchiseId");
    if (lsId && FRANCHISES[lsId]) return FRANCHISES[lsId];
  } catch (_) {}

  // 3) Fallback razonable (Principal)
  return FRANCHISES["1"];
}
