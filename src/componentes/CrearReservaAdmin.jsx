import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const CrearReservaAdmin = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();

  const [sucursales, setSucursales] = useState([]);
  const [sucursalSeleccionada, setSucursalSeleccionada] = useState(null);

  const [servicios, setServicios] = useState([]);
  const [colaboradores, setColaboradores] = useState([]);
  const [slots, setSlots] = useState([]);
  const [diasUnicos, setDiasUnicos] = useState([]);
  const [horarios, setHorarios] = useState([]);

  const [servicioSeleccionado, setServicioSeleccionado] = useState(null);
  const [colaboradorSeleccionado, setColaboradorSeleccionado] = useState(null);
  const [diaSeleccionado, setDiaSeleccionado] = useState("");
  const [horaSeleccionada, setHoraSeleccionada] = useState("");

  const [cliente, setCliente] = useState({
    nombre: "",
    apellido: "",
    email: "",
    telefono: "",
  });

  const [formaPago, setFormaPago] = useState("local");

  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`${apiUrl}/api/Franchise`)
      .then((response) => response.json())
      .then((data) => {
        if (data.codigo === 200 && data.sucursales) {
          setSucursales(data.sucursales);
        } else {
          console.error("Error al obtener sucursales:", data.mensaje);
        }
      })
      .catch((error) => console.error("Error en la petición:", error));
  }, []);

  useEffect(() => {
    setServicios([]);
    setColaboradores([]);
    setServicioSeleccionado(null);
    setColaboradorSeleccionado(null);
    setDiaSeleccionado("");
    setHoraSeleccionada("");
    if (!sucursalSeleccionada) return;

    fetch(`${apiUrl}/api/Service/GetByFranchiseId/${sucursalSeleccionada.id}`)
      .then((res) => res.json())
      .then((data) => data.codigo === 200 && setServicios(data.servicios));
  }, [sucursalSeleccionada]);

  useEffect(() => {
    setColaboradores([]);
    setColaboradorSeleccionado(null);
    if (!sucursalSeleccionada || !servicioSeleccionado) return;

    fetch(`${apiUrl}/api/Collaborator/GetByFranchiseId/${sucursalSeleccionada.id}`)
      .then((res) => res.json())
      .then((data) => data.codigo === 200 && setColaboradores(data.colaboradores));
  }, [sucursalSeleccionada, servicioSeleccionado]);

  useEffect(() => {
    if (!sucursalSeleccionada || !colaboradorSeleccionado || !servicioSeleccionado) return;

    fetch(
      `${apiUrl}/api/Agenda/Available-Slots?collaboratorId=${colaboradorSeleccionado.id}&serviceId=${servicioSeleccionado.id}`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.codigo === 200) {
          const all = data.appointmentSlots.flat().filter((s) => !s.isReserved);
          setSlots(all);
          const fechas = [...new Map(all.map((s) => [s.startTime.split("T")[0], s])).values()];
          setDiasUnicos(fechas);
          setDiaSeleccionado(fechas[0]?.startTime.split("T")[0]);
        }
      });
  }, [sucursalSeleccionada, colaboradorSeleccionado, servicioSeleccionado]);

  useEffect(() => {
    if (!diaSeleccionado) return;
    const horariosDisponibles = slots.filter((s) => s.startTime.split("T")[0] === diaSeleccionado);
    setHorarios(horariosDisponibles);
  }, [diaSeleccionado, slots]);

  const resetReserva = () => {
    setServicioSeleccionado(null);
    setColaboradorSeleccionado(null);
    setDiaSeleccionado("");
    setHoraSeleccionada("");
    setCliente({ nombre: "", apellido: "", email: "", telefono: "" });
    setFormaPago("local");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      servicioId: servicioSeleccionado?.id,
      colaboradorId: colaboradorSeleccionado?.id,
      fecha: diaSeleccionado,
      hora: horaSeleccionada,
      cliente,
      formaPago,
      franchiseId: sucursalSeleccionada?.id,
    };

    setLoading(true);
    try {
      const response = await fetch(`${apiUrl}/api/Appointment/FinalizeAppointment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        setMensaje(data.mensaje || "Reserva realizada correctamente");
        setTipoMensaje("success");
        setTimeout(() => {
          resetReserva();
          navigate(`/HomePage/${sucursalSeleccionada.id}`);
        }, 3000);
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
    <form onSubmit={handleSubmit} className="p-6 max-w-lg mx-auto space-y-6 bg-white shadow-md rounded-lg">
      <h1 className="text-2xl font-bold text-center">Crear Reserva</h1>

      {mensaje && (
        <div className={`text-center p-3 rounded ${tipoMensaje === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
          {mensaje}
        </div>
      )}

      {/* Sección: Datos de Reserva */}
      <div className="space-y-4 border border-gray-200 p-4 rounded-md bg-gray-50">
        <h2 className="text-lg font-semibold mb-5 mx-5">Datos de la reserva</h2>

        <div className="space-y-2 mb-4">
          <label className="block font-medium mx-5">Sucursal</label>
          <select
            onChange={(e) => setSucursalSeleccionada(JSON.parse(e.target.value))}
            required
            className="w-full border px-3 py-2 rounded"
          >
            <option value="">Seleccionar sucursal</option>
            {sucursales.map((s) => (
              <option key={s.id} value={JSON.stringify(s)}>{s.name}</option>
            ))}
          </select>
        </div>

        {sucursalSeleccionada && (
          <>
            <div className="space-y-2 mb-4">
              <label className="block font-medium mx-5">Servicio</label>
              <select
                onChange={(e) => setServicioSeleccionado(JSON.parse(e.target.value))}
                required
                className="w-full border px-3 py-2 rounded"
              >
                <option value="">Seleccionar servicio</option>
                {servicios.map((s) => (
                  <option key={s.id} value={JSON.stringify(s)}>{s.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2 mb-4">
              <label className="block font-medium mx-5">Barbero</label>
              <select
                onChange={(e) => setColaboradorSeleccionado(JSON.parse(e.target.value))}
                required
                className="w-full border px-3 py-2 rounded"
              >
                <option value="">Seleccionar barbero</option>
                {colaboradores.map((c) => (
                  <option key={c.id} value={JSON.stringify(c)}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2 mb-4">
              <label className="block font-medium mx-5">Fecha</label>
              <input
                type="date"
                value={diaSeleccionado}
                onChange={(e) => setDiaSeleccionado(e.target.value)}
                className="w-full border px-3 py-2 rounded"
                required
              />
            </div>

            <div className="space-y-2 mb-4">
              <label className="block font-medium mx-5">Horario</label>
              <select
                onChange={(e) => setHoraSeleccionada(e.target.value)}
                required
                className="w-full border px-3 py-2 rounded"
              >
                <option value="">Seleccionar horario</option>
                {horarios.map((s) => {
                  const hora = s.startTime.split("T")[1].slice(0, 5);
                  return <option key={s.startTime} value={s.startTime}>{hora}</option>;
                })}
              </select>
            </div>
          </>
        )}
      </div>

      {/* Sección: Datos del Cliente */}
      <div className="space-y-4 border border-gray-200 p-4 rounded-md bg-gray-50">
        <h2 className="text-lg font-semibold mx-5 mb-5">Datos del cliente</h2>

        <div className="space-y-2 mb-4">
          <label className="block font-medium mx-5">Nombre</label>
          <input
            type="text"
            value={cliente.nombre}
            onChange={(e) => setCliente({ ...cliente, nombre: e.target.value })}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>

        <div className="space-y-2 mb-4">
          <label className="block font-medium mx-5">Apellido</label>
          <input
            type="text"
            value={cliente.apellido}
            onChange={(e) => setCliente({ ...cliente, apellido: e.target.value })}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>

        <div className="space-y-2 mb-4">
          <label className="block font-medium mx-5">Email</label>
          <input
            type="email"
            value={cliente.email}
            onChange={(e) => setCliente({ ...cliente, email: e.target.value })}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>

        <div className="space-y-2 mb-4">
          <label className="block font-medium mx-5">Teléfono</label>
          <input
            type="tel"
            value={cliente.telefono}
            onChange={(e) => setCliente({ ...cliente, telefono: e.target.value })}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>

        <div className="space-y-2 mx-5">
          <label className="block font-medium mb-4">Forma de pago</label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 mx-5">
              <input
                type="radio"
                name="pago"
                value="local"
                checked={formaPago === "local"}
                onChange={() => setFormaPago("local")}
              />
              <span>Paga en el local</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="pago"
                value="online"
                checked={formaPago === "online"}
                onChange={() => setFormaPago("online")}
              />
              <span>Pago confirmado</span>
            </label>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading || !sucursalSeleccionada}
        className="bg-black text-white w-full py-2 rounded hover:bg-gray-800 transition disabled:opacity-50"
      >
        {loading ? "Creando..." : "Crear Reserva"}
      </button>
    </form>
  );
};

export default CrearReservaAdmin;
