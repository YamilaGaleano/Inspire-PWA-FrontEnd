import { useState } from "react";
import { useReserva } from "../context/ReservaContext";
import { useNavigate, Navigate  } from "react-router-dom";
import MercadoPagoButton from "./Payment/MercadoPagoButton";
import { useStepGuard } from './hooks/useStepGuard';

const ReservaConfirmar = () => {

  const { allowed } = useStepGuard('confirmar');
  if (!allowed) return <Navigate to="/" replace />;

  const {
    servicioSeleccionado,
    colaboradorSeleccionado,
    sucursalSeleccionada,
    horariosSeleccionados,
    resetReserva,
  } = useReserva();

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [formaPago, setFormaPago] = useState("local");
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState(null);
  const [tipoMensaje, setTipoMensaje] = useState("success");
  const [redirigiendo, setRedirigiendo] = useState(false);
  const navigate = useNavigate();

  const apiUrl = import.meta.env.VITE_API_URL;

  const handleConfirmar = async () => {
    if (!nombre || !email || !telefono) {
      setMensaje("Por favor completá todos los campos");
      setTipoMensaje("danger");
      return false;
    }

    const payload = {
      name: nombre,
      email: email,
      phone: telefono,
      serviceId: servicioSeleccionado.id,
      franchiseId: sucursalSeleccionada.id,
      appointmentSlots: horariosSeleccionados.map((h) => h.id),
      collaboratorId:
        colaboradorSeleccionado.id === "random"
          ? 0
          : colaboradorSeleccionado.id,
      isPaid: false,
    };

    setLoading(true);
    try {
      const response = await fetch(
        `${apiUrl}/api/Appointment/FinalizeAppointment`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMensaje(data.mensaje || "Reserva realizada correctamente");
        setTipoMensaje("success");

        if (formaPago === "local") {
          const franchiseId = sucursalSeleccionada.id;
          setRedirigiendo(true);
          setTimeout(() => {
            resetReserva(); // Limpiás datos pero mantenés franchiseId
            navigate(`/HomePage/${franchiseId}`);
          }, 5000);
        }

        return true;
      } else {
        setMensaje(data.mensaje || "Error al crear la reserva");
        setTipoMensaje("danger");
        return false;
      }
    } catch (err) {
      console.error("Error al confirmar:", err);
      setMensaje("Ocurrió un error al conectar con el servidor.");
      setTipoMensaje("danger");
      return false; //para asegurar que no da problemas con el flujo de mercado pago

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "600px" }}>
        <h2 className="mb-4 text-center">Confirmá tu reserva</h2>

        {/* Mensaje de éxito o error */}
        {mensaje && (
          <div
            className={`alert alert-${tipoMensaje} text-center`}
            role="alert"
          >
            {mensaje}
          </div>
        )}

        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input
            className="form-control"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Teléfono</label>
          <input
            className="form-control"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="form-label mb-2">Forma de pago</label>
          <div className="d-flex gap-4">
            <div className="form-check">
              <input
                type="radio"
                className="form-check-input"
                name="pago"
                value="local"
                checked={formaPago === "local"}
                onChange={() => setFormaPago("local")}
                id="pagoLocal"
              />
              <label className="form-check-label" htmlFor="pagoLocal">
                Paga en el local
              </label>
            </div>
            <div className="form-check">
              <input
                type="radio"
                className="form-check-input"
                name="pago"
                value="online"
                checked={formaPago === "online"}
                onChange={() => setFormaPago("online")}
                id="pagoOnline"
              />
              <label className="form-check-label" htmlFor="pagoOnline">
                Pago con MercadoPago
              </label>
            </div>
          </div>
        </div>

        {formaPago === "local" &&(
          <button
            className="btn btn-primary w-100 py-2"
            onClick={handleConfirmar}
            disabled={loading}
          >
            {loading ? "Confirmando..." : "Confirmar reserva"}
          </button>
        )}
        {formaPago === "online" && (
          <div className="mt-3">
            <MercadoPagoButton
              amount={servicioSeleccionado?.price}
              description={`Reserva de ${servicioSeleccionado?.name}`}
              appointmentDate={horariosSeleccionados[0]?.startTime}
              onBeforePay={handleConfirmar}
            />
          </div>
        )}
        {redirigiendo && (
          <div className="text-center mt-3">
            <div className="spinner-border text-primary" role="status" />
            <p className="mt-2 text-muted">
              Reserva confirmada. Redirigiendo al inicio...
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReservaConfirmar;
