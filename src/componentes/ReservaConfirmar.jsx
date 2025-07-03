import { useState } from "react";
import { useReserva } from "../context/ReservaContext";
import { useNavigate } from "react-router-dom";

const ReservaConfirmar = () => {
    const {
        servicioSeleccionado,
        colaboradorSeleccionado,
        sucursalSeleccionada,
        horariosSeleccionados,
        resetReserva, // <--- importalo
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
            return;
        }

        const payload = {
            name: nombre,
            email: email,
            phone: telefono,
            serviceId: servicioSeleccionado.id,
            franchiseId: sucursalSeleccionada.id,
            appointmentSlots: horariosSeleccionados.map(h => h.id),
            collaboratorId: colaboradorSeleccionado.id === "random" ? 0 : colaboradorSeleccionado.id,
            isPaid: formaPago === "online"
        };

        setLoading(true);
        try {
            const response = await fetch(`${apiUrl}/api/Appointment/FinalizeAppointment`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (response.ok) {
                setMensaje(data.mensaje || "Reserva realizada correctamente");
                setTipoMensaje("success");
                const franchiseId = sucursalSeleccionada.id;
                setRedirigiendo(true);
                setTimeout(() => {
                    resetReserva(); // Limpiás datos pero mantenés franchiseId
                    navigate(`/HomePage/${franchiseId}`);
                }, 5000);
            } else {
                setMensaje(data.mensaje || "Error al crear la reserva");
                setTipoMensaje("danger");
            }
        } catch (err) {
            console.error("Error al confirmar:", err);
            setMensaje("Ocurrió un error al conectar con el servidor.");
            setTipoMensaje("danger");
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
                    <div className={`alert alert-${tipoMensaje} text-center`} role="alert">
                        {mensaje}
                    </div>
                )}

                <div className="mb-3">
                    <label className="form-label">Nombre</label>
                    <input className="form-control" value={nombre} onChange={e => setNombre(e.target.value)} />
                </div>

                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" value={email} onChange={e => setEmail(e.target.value)} />
                </div>

                <div className="mb-3">
                    <label className="form-label">Teléfono</label>
                    <input className="form-control" value={telefono} onChange={e => setTelefono(e.target.value)} />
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
                                Pago confirmado
                            </label>
                        </div>
                    </div>
                </div>

                <button className="btn btn-primary w-100 py-2" onClick={handleConfirmar} disabled={loading}>
                    {loading ? "Confirmando..." : "Confirmar reserva"}
                </button>

                {redirigiendo && (
                    <div className="text-center mt-3">
                        <div className="spinner-border text-primary" role="status" />
                        <p className="mt-2 text-muted">Reserva confirmada 🎉 Redirigiendo al inicio...</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ReservaConfirmar;
