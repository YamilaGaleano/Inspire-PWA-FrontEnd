// src/components/Mapa.jsx
import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import "./../styles/mapa.css";

/** Lee franquicia desde LS (no busca coordenadas, solo address) */
function readFranchiseFromLS(idFromParams) {
  const baseKeys = ["franchise", "selectedFranchise", "franchise_selected", "Franchise", "currentFranchise"];
  const idKeys = idFromParams ? baseKeys.flatMap(k => [`${k}_${idFromParams}`, `${k}${idFromParams}`]) : [];
  const keys = [...baseKeys, ...idKeys];

  for (const k of keys) {
    try {
      const raw = localStorage.getItem(k);
      if (!raw) continue;
      const obj = JSON.parse(raw);
      if (obj?.address) return obj;
      if (obj?.franchise?.address) return obj.franchise;
      if (obj?.data?.franchise?.address) return obj.data.franchise;
    } catch {}
  }
  return null;
}

/** Construye embed OSM centrado con marker */
function buildOSMEmbed(lat, lon) {
  const d = 0.01;
  const bbox = [
    (lon - d).toFixed(6),
    (lat - d).toFixed(6),
    (lon + d).toFixed(6),
    (lat + d).toFixed(6),
  ].join(",");
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`;
}

export default function Mapa() {
  const { id } = useParams();
  const googleApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  const franchise = useMemo(() => readFranchiseFromLS(id), [id]);
  const name = franchise?.name || "Inspire Barbería";
  const phone = franchise?.phone || "";
  const photoUrl = franchise?.photo?.url;
  const rawAddress = (franchise?.address || "").trim();

  // Estado de geocodificación SOLO para OSM (sin API key)
  const [coords, setCoords] = useState(null); // {lat, lon}
  const [loadingGeo, setLoadingGeo] = useState(false);
  const [geoError, setGeoError] = useState("");

  // Geocodifica la dirección textual con Nominatim si NO hay API key
  useEffect(() => {
    setCoords(null);
    setGeoError("");

    // 1) Si no hay dirección, nada que hacer
    if (!rawAddress) return;

    // 2) Con Google no geocodificamos: el embed lo hace solo
    if (googleApiKey) return;

    const cacheKey = `geo_${rawAddress}`;
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        const c = JSON.parse(cached);
        if (c?.lat && c?.lon) {
          setCoords(c);
          return;
        }
      }
    } catch {}

    let cancelled = false;
    (async () => {
      setLoadingGeo(true);
      try {
        const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(rawAddress)}`;
        const resp = await fetch(url, { headers: { "Accept-Language": "es,en;q=0.9" } });
        const data = await resp.json();
        const hit = data?.[0];
        if (hit?.lat && hit?.lon) {
          const c = { lat: parseFloat(hit.lat), lon: parseFloat(hit.lon) };
          localStorage.setItem(cacheKey, JSON.stringify(c));
          if (!cancelled) setCoords(c);
        } else {
          if (!cancelled) setGeoError("No se encontró la dirección en OpenStreetMap.");
        }
      } catch {
        if (!cancelled) setGeoError("Error consultando OpenStreetMap.");
      } finally {
        if (!cancelled) setLoadingGeo(false);
      }
    })();

    return () => { cancelled = true; };
  }, [rawAddress, googleApiKey]);

  // URL del iframe (Google o OSM)
  const embedSrc = useMemo(() => {
    if (googleApiKey && rawAddress) {
      // Google geocodifica y marca directo usando la dirección textual del LS
      return `https://www.google.com/maps/embed/v1/place?key=${googleApiKey}&q=${encodeURIComponent(rawAddress)}`;
    }
    if (coords) return buildOSMEmbed(coords.lat, coords.lon);
    return null;
  }, [googleApiKey, rawAddress, coords]);

  // Link de "Ver ruta"
  const mapsUrl =
    googleApiKey && rawAddress
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(rawAddress)}`
      : coords
      ? `https://www.openstreetmap.org/?mlat=${coords.lat}&mlon=${coords.lon}#map=16/${coords.lat}/${coords.lon}`
      : "#";

  return (
    <section id="ubicacion" className="mapa-section" aria-label="Ubicación de la barbería">
      <div className="mapa-inner">
        <div className="mapa-container">
          <div className="mapa-left" aria-label="Mapa">
            {embedSrc ? (
              <iframe
                className="mapa-embed"
                src={embedSrc}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                title={`Mapa de ${name}`}
              />
            ) : (
              <div className="mapa-embed" style={{ display: "grid", placeItems: "center", padding: 16 }}>
                {!rawAddress
                  ? "Dirección no disponible."
                  : googleApiKey
                  ? "Cargando mapa…"
                  : loadingGeo
                  ? "Buscando ubicación…"
                  : geoError || "No se pudo mostrar el mapa."}
              </div>
            )}
          </div>

          <aside className="mapa-right">
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              {photoUrl && (
                <img
                  src={photoUrl}
                  alt={name}
                  width={56}
                  height={56}
                  style={{ borderRadius: 12, objectFit: "cover" }}
                />
              )}
              <div>
                <h3 className="mapa-title">{name}</h3>
                {rawAddress && <p className="mapa-address">{rawAddress}</p>}
                {phone && <p className="mapa-phone">Tel: {phone}</p>}
              </div>
            </div>

            <div className="mapa-block">
              <h4>Misión</h4>
              <p>Brindar una experiencia moderna y cercana, con técnicas actuales y atención personalizada.</p>
            </div>

            <div className="mapa-block">
              <h4>Sobre la barbería</h4>
              <p>Cortes de precisión, perfilado de barba y asesoría de estilo. Tu look, en buenas manos.</p>
            </div>

            <a className="mapa-cta" href={mapsUrl} target="_blank" rel="noopener noreferrer">
              Ver ruta en {googleApiKey ? "Google Maps" : "OpenStreetMap"} <span className="mapa-cta-chev" aria-hidden>↗</span>
            </a>

            {/* {!googleApiKey && (
              <small className="mapa-note">
                * Mostrando mapa con OpenStreetMap (sin API key). Para usar Google Maps Embed, definí <code>VITE_GOOGLE_MAPS_API_KEY</code>.
              </small>
            )} */}
          </aside>
        </div>
      </div>
    </section>
  );
}
