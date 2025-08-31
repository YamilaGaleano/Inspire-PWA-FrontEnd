// src/components/Mapa.jsx
import { useEffect, useMemo, useRef } from "react";
import { useParams } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./../styles/mapa.css";
import { getSelectedFranchise } from "../data/franchises";

// Fix de íconos para Vite (marcador, sombra) — necesario para que cargue la sombra por defecto
import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import iconUrl from "leaflet/dist/images/marker-icon.png";
import shadowUrl from "leaflet/dist/images/marker-shadow.png";
L.Icon.Default.mergeOptions({ iconRetinaUrl, iconUrl, shadowUrl });

// Actualiza la vista cuando cambia la franquicia
function FitToFranchise({ center, zoom = 15 }) {
  const map = useMap();
  useMemo(() => {
    if (center) map.setView(center, zoom, { animate: true });
  }, [center, zoom, map]);
  return null;
}

// Pin rojo "clásico" en SVG (sin assets externos)
const redPinIcon = L.divIcon({
  className: "leaflet-div-icon", // clase base de Leaflet para no heredar bordes raros
  html: `
    <svg width="26" height="38" viewBox="0 0 26 38" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" flood-color="rgba(0,0,0,0.35)"/>
        </filter>
      </defs>
      <path filter="url(#shadow)" d="M13 0C6.1 0 0.5 5.56 0.5 12.43c0 7.7 8.6 17.54 11.5 21.06a2 2 0 0 0 3 0c2.9-3.52 11.5-13.36 11.5-21.06C26.5 5.56 20 0 13 0z" fill="#E53935"/>
      <circle cx="13" cy="12.5" r="4.5" fill="#fff"/>
    </svg>
  `,
  iconSize: [26, 38],
  iconAnchor: [13, 38],   // punta del pin
  popupAnchor: [0, -34],  // popup arriba del pin
});

const Mapa = () => {
  const { id } = useParams();
  const selected = getSelectedFranchise(id);

  const center = [selected.lat, selected.lng];
  const mapsUrl = `https://www.google.com/maps?q=${selected.lat},${selected.lng}`;

  // abrir popup automáticamente
  const markerRef = useRef(null);
  useEffect(() => {
    if (markerRef.current) {
      try {
        markerRef.current.openPopup();
      } catch {}
    }
  }, [center[0], center[1]]);

  return (
    <section id="ubicacion" className="mapa-section" aria-label="Ubicación de la barbería">
      <div className="mapa-inner">
        <div className="mapa-container">
          <div className="mapa-left" aria-label="Mapa interactivo">
            <MapContainer
              center={center}
              zoom={15}
              scrollWheelZoom={true}
              className="mapa-leaflet"
            >
              <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {/* 📍 Pin rojo clásico + popup auto-abierto */}
              <Marker position={center} ref={markerRef} icon={redPinIcon} riseOnHover={true}>
                <Popup autoPan={true}>
                  <strong>{selected.name}</strong>
                  <br />
                  {selected.address}
                </Popup>
              </Marker>

              <FitToFranchise center={center} />
            </MapContainer>
          </div>

          <aside className="mapa-right">
            <h3 className="mapa-title">{selected.name}</h3>
            <p className="mapa-address">{selected.address}</p>

            <div className="mapa-block">
              <h4>Misión</h4>
              <p>{selected.mission}</p>
            </div>

            <div className="mapa-block">
              <h4>Sobre la barbería</h4>
              <p>{selected.description}</p>
            </div>

            <a
              className="mapa-cta"
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir ubicación en Google Maps"
            >
              Ver ruta en Google Maps <span className="mapa-cta-chev" aria-hidden>↗</span>
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Mapa;
