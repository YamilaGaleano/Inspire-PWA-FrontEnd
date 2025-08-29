// src/components/Mapa.jsx
import { useMemo } from "react";
import { useParams } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./../styles/mapa.css";

// Fix de íconos para Vite (marcador, sombra)
import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import iconUrl from "leaflet/dist/images/marker-icon.png";
import shadowUrl from "leaflet/dist/images/marker-shadow.png";
L.Icon.Default.mergeOptions({ iconRetinaUrl, iconUrl, shadowUrl });

// Hardcode de franquicias por ID (ejemplos)
const FRANCHISES = {
  "1": {
    name: "Inspire – Centro",
    lat: -34.905, lng: -56.191,
    address: "Constituyente 1467, Montevideo",
    mission: "Ofrecer una experiencia de barbería moderna centrada en el cliente.",
    description:
      "Cortes de precisión, perfilado de barba y asesoría de estilo en pleno centro.",
  },
  "2": {
    name: "Inspire – Pocitos",
    lat: -34.912, lng: -56.150,
    address: "Av. Brasil 1234, Montevideo",
    mission: "Elevar tu estilo con técnicas actuales y productos de calidad.",
    description:
      "Ambiente relajado, atención personalizada y horarios extendidos.",
  },
  // agrega más IDs aquí...
};

// Componente que actualiza la vista cuando cambia la franquicia
function FitToFranchise({ center, zoom = 15 }) {
  const map = useMap();
  useMemo(() => {
    if (center) map.setView(center, zoom, { animate: true });
  }, [center, zoom, map]);
  return null;
}

const Mapa = () => {
  const { id } = useParams();

  const selected = FRANCHISES[id] ?? {
    name: "Inspire – Sucursal",
    lat: -34.905, lng: -56.191,
    address: "Dirección no disponible",
    mission: "Nuestra misión es cuidar tu estilo con excelencia.",
    description:
      "Seleccioná una franquicia válida para ver su ubicación exacta.",
  };

  const center = [selected.lat, selected.lng];

  return (
    <section className="mapa-section" aria-label="Ubicación de la barbería">
      <div className="mapa-container">
        <div className="mapa-left">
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
            <Marker position={center}>
              <Popup>
                <strong>{selected.name}</strong><br />
                {selected.address}
              </Popup>
            </Marker>
            <FitToFranchise center={center} />
          </MapContainer>
        </div>

        <div className="mapa-right">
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
        </div>
      </div>
    </section>
  );
};

export default Mapa;
