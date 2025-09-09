import { useEffect, useState } from "react";
import { Modal, Button, Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const ModalCrearReserva = ({ show, handleClose }) => {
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
    if (show) {
      fetch(`${apiUrl}/api/Franchise`)
        .then((res) => res.json())
        .then((data) => {
          if (data.codigo === 200) setSucursales(data.sucursales);
        });
    }
  }, [show]);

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

  const getBloqueHorarios = (slots, startTime, duracionMinutos) => {
  const minutosPorSlot = 5;
  const cantidadSlotsNecesarios = Math.ceil(duracionMinutos / minutosPorSlot);

  const startIndex = slots.findIndex(s => s.startTime === startTime);
  if (startIndex === -1) return [];

  const bloque = slots.slice(startIndex, startIndex + cantidadSlotsNecesarios);

  // Validar que son consecutivos
  for (let i = 1; i < bloque.length; i++) {
    const prev = new Date(bloque[i - 1].startTime);
    const curr = new Date(bloque[i].startTime);
    const diff = (curr - prev) / (1000 * 60); // en minutos
    if (diff !== minutosPorSlot) return []; // No son consecutivos
  }

  return bloque;
};

  useEffect(() => {
    if (!sucursalSeleccionada || !servicioSeleccionado) return;

    fetch(`${apiUrl}/api/Collaborator/GetByFranchiseId/${sucursalSeleccionada.id}`)
      .then((res) => res.json())
      .then((data) => data.codigo === 200 && setColaboradores(data.colaboradores));
  }, [sucursalSeleccionada, servicioSeleccionado]);

  useEffect(() => {
    if (!sucursalSeleccionada || !colaboradorSeleccionado || !servicioSeleccionado || !diaSeleccionado) return;

    const fechaActual = new Date().toISOString().split("T")[0]; // formato YYYY-MM-DD
    const fecha = diaSeleccionado || fechaActual;

    fetch(`${apiUrl}/api/Agenda/Available-Slots?collaboratorId=${colaboradorSeleccionado.id}&serviceId=${servicioSeleccionado.id}&date=${fecha}`)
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

  }, [diaSeleccionado]);

  useEffect(() => {
    if (!diaSeleccionado) return;
    const horariosDisponibles = slots.filter((s) => s.startTime.split("T")[0] === diaSeleccionado);
    setHorarios(horariosDisponibles);
  }, [diaSeleccionado, slots]);

  const resetReserva = () => {
    setSucursalSeleccionada(null);
    setServicioSeleccionado(null);
    setColaboradorSeleccionado(null);
    setDiaSeleccionado("");
    setHoraSeleccionada("");
    setCliente({ nombre: "", apellido: "", email: "", telefono: "" });
    setFormaPago("local");
  };

  

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  const slotSeleccionado = slots.find(s => s.startTime === horaSeleccionada);
  if (!slotSeleccionado) {
    setMensaje("No se pudo encontrar el slot seleccionado");
    setTipoMensaje("danger");
    setLoading(false);
    return;
  }

  const bloqueSeleccionado = getBloqueHorarios(slots, horaSeleccionada, servicioSeleccionado.duration);

  if (bloqueSeleccionado.length === 0) {
    setMensaje("No hay suficientes turnos disponibles para cubrir la duración del servicio.");
    setTipoMensaje("danger");
    setLoading(false);
    return;
  }

  const payload = {
    name: `${cliente.nombre} ${cliente.apellido}`,
    email: cliente.email,
    phone: cliente.telefono,
    serviceId: servicioSeleccionado.id,
    franchiseId: sucursalSeleccionada.id,
    appointmentSlots: bloqueSeleccionado.map(s => s.id),
    collaboratorId: colaboradorSeleccionado.id,
    isPaid: formaPago === "online"
  };


  try {
    const response = await fetch(`${apiUrl}/api/Appointment/FinalizeAppointment`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (response.ok) {
      setMensaje(data.mensaje || "Reserva creada");
      setTipoMensaje("success");
      setTimeout(() => {
        resetReserva();
        handleClose();
      }, 2000);
    } else {
      setMensaje(data.mensaje || "Error al crear reserva");
      setTipoMensaje("danger");
    }
  } catch {
    setMensaje("Error al conectar con el servidor");
    setTipoMensaje("danger");
  } finally {
    setLoading(false);
  }
};

  return (
    <Modal show={show} onHide={handleClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>Crear Reserva</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {mensaje && (
          <div className={`alert alert-${tipoMensaje}`} role="alert">
            {mensaje}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          {/* SUCURSAL */}
          <div className="mb-3">
            <label className="form-label">Sucursal</label>
            <select className="form-select" required onChange={(e) => setSucursalSeleccionada(JSON.parse(e.target.value))}>
              <option value="">Seleccionar</option>
              {sucursales.map(s => (
                <option key={s.id} value={JSON.stringify(s)}>{s.name}</option>
              ))}
            </select>
          </div>

          {sucursalSeleccionada && (
            <>
              {/* SERVICIO */}
              <div className="mb-3">
                <label className="form-label">Servicio</label>
                <select className="form-select" required onChange={(e) => setServicioSeleccionado(JSON.parse(e.target.value))}>
                  <option value="">Seleccionar</option>
                  {servicios.map(s => (
                    <option key={s.id} value={JSON.stringify(s)}>{s.name}</option>
                  ))}
                </select>
              </div>

              {/* BARBERO */}
              <div className="mb-3">
                <label className="form-label">Barbero</label>
                <select className="form-select" required onChange={(e) => setColaboradorSeleccionado(JSON.parse(e.target.value))}>
                  <option value="">Seleccionar</option>
                  {colaboradores.map(c => (
                    <option key={c.id} value={JSON.stringify(c)}>{c.name}</option>
                  ))}
                </select>
              </div>

              {/* FECHA */}
              <div className="mb-3">
                <label className="form-label">Fecha</label>
                <input type="date" className="form-control" required value={diaSeleccionado} onChange={(e) => setDiaSeleccionado(e.target.value)} />
              </div>

              {/* HORA */}
              <div className="mb-3">
                <label className="form-label">Hora</label>
                <select className="form-select" required onChange={(e) => setHoraSeleccionada(e.target.value)}>
                  <option value="">Seleccionar</option>
                  {horarios.map(h => {
                    const hora = h.startTime.split("T")[1].slice(0, 5);
                    return <option key={h.startTime} value={h.startTime}>{hora}</option>;
                  })}
                </select>
              </div>
            </>
          )}

          {/* CLIENTE */}
          <hr />
          <div className="mb-3">
            <label className="form-label">Nombre</label>
            <input type="text" className="form-control" required value={cliente.nombre} onChange={(e) => setCliente({ ...cliente, nombre: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Apellido</label>
            <input type="text" className="form-control" required value={cliente.apellido} onChange={(e) => setCliente({ ...cliente, apellido: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" required value={cliente.email} onChange={(e) => setCliente({ ...cliente, email: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Teléfono</label>
            <input type="tel" className="form-control" required value={cliente.telefono} onChange={(e) => setCliente({ ...cliente, telefono: e.target.value })} />
          </div>

          {/* FORMA DE PAGO */}
          <div className="mb-3">
            <label className="form-label">Forma de pago</label>
            <div className="form-check">
              <input className="form-check-input" type="radio" name="pago" value="local" checked={formaPago === "local"} onChange={() => setFormaPago("local")} />
              <label className="form-check-label">Paga en el local</label>
            </div>
            <div className="form-check">
              <input className="form-check-input" type="radio" name="pago" value="online" checked={formaPago === "online"} onChange={() => setFormaPago("online")} />
              <label className="form-check-label">Pago confirmado</label>
            </div>
          </div>

          <Button type="submit" className="w-100" variant="dark" disabled={loading || !sucursalSeleccionada}>
            {loading ? <Spinner animation="border" size="sm" /> : "Crear Reserva"}
          </Button>
        </form>
      </Modal.Body>
    </Modal>
  );
};

export default ModalCrearReserva;
