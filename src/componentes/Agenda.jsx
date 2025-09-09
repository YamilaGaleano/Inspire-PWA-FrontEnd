import { useEffect, useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { Modal, Button, Form, Row, Col, Badge } from "react-bootstrap";
import ModalCrearReserva from "./ModalCrearReserva";
import { FaPlus } from "react-icons/fa";

const localizer = momentLocalizer(moment);

const Agenda = () => {
  const [eventos, setEventos] = useState([]);
  const [eventoSeleccionado, setEventoSeleccionado] = useState(null);
  const [vistaActual, setVistaActual] = useState("week");
  const [fechaActual, setFechaActual] = useState(new Date());
  const [isUpdating, setIsUpdating] = useState(false);
  const [showDisableModal, setShowDisableModal] = useState(false);
  const [disableStart, setDisableStart] = useState("");
  const [disableEnd, setDisableEnd] = useState("");
  const [showModalCrear, setShowModalCrear] = useState(false);

  const apiUrl = import.meta.env.VITE_API_URL;
  const role = sessionStorage.getItem("rol");

  useEffect(() => {
    obtenerReservas();
  }, []);

  const traducirEstado = (estado) => {
    const mapaEstados = {
      Available: "Disponible",
      Reserved: "Reservado",
      Cancelled: "Cancelado",
      Completed: "Completado",
      Pending: "Pendiente",
      Unavailable: "No Disponible",
      Confirmado: "Confirmado",
    };

    return mapaEstados[estado] || estado;
  };

  const obtenerColorPorEstado = (estado) => {
    const colores = {
      Completed: "#28a745", // Verde para completado
      Cancelled: "#6c757d", // Gris para cancelado
      Available: "#17a2b8", // Azul claro para disponible
      Reserved: "#007bff", // Azul para reservado
      Pending: "#ffc107", // Amarillo para pendiente
      Unavailable: "#dc3545", // Rojo para no disponible
      Confirmado: "#007bff", // Azul para confirmado
    };

    return colores[estado] || "#007bff"; // Azul por defecto
  };

  const calcularDuracionDesdeAppointmentTime = (appointmentTime) => {
  if (!appointmentTime || !appointmentTime.includes(" - ")) return 30; // fallback

  const [inicioStr, finStr] = appointmentTime.split(" - ");
  const formato = "HH:mm:ss";

  const inicio = moment(inicioStr, formato);
  const fin = moment(finStr, formato);

  return fin.diff(inicio, "minutes");
};


  const obtenerReservas = async () => {
    try {
      const colaboradorId = sessionStorage.getItem("user");
      const baseUrl = `${apiUrl}/api/Appointment/GetAppointmentsFiltered`;
      const url =
        role === "Admin"
          ? baseUrl
          : `${baseUrl}?collaboratorId=${colaboradorId}`;

      const response = await fetch(url);

      if (!response.ok) {
        console.warn(
          "No se pudieron obtener reservas. Status:",
          response.status
        );
        setEventos([]);
        return;
      }

      const data = await response.json();
      console.log("Reservas (raw):", data);

      if (data.codigo === 200 && Array.isArray(data.appointmentSlots)) {
        const inicioHoy = moment().startOf("day");
        const finMes = moment().add(1, "month").endOf("day");

        const eventosFormateados = data.appointmentSlots
          .map((r) => {
              const mStart = moment(r.appointmentDate);
              const duracion = calcularDuracionDesdeAppointmentTime(r.appointmentTime);
              const mEnd = mStart.clone().add(duracion, "minutes");

            return {
              id: r.appointmentID,
              title: `${r.serviceName} con ${r.clientName || "Cliente"}`,
              start: mStart.toDate(),
              end: mEnd.toDate(),
              servicio: r.serviceName,
              cliente: r.clientName,
              estado: r.status || "Confirmado",
              duracion: duracion,
              colaborador: r.collaboratorName,
              style: {
                backgroundColor: obtenerColorPorEstado(r.status),
                color: "white",
                borderRadius: "4px",
                border: "none",
                opacity: r.status === "Cancelled" ? 0.7 : 1,
                fontSize: "12px",
                padding: "2px 4px",
              },
            };
          })
          .filter((e) => {
            const m = moment(e.start);
            return m.isSameOrAfter(inicioHoy) && m.isSameOrBefore(finMes);
          });

        console.log("Reservas (parseadas):", eventosFormateados);
        setEventos(eventosFormateados);
      } else {
        setEventos([]);
      }
    } catch (error) {
      console.error("Error al obtener reservas:", error);
      setEventos([]);
    }
  };

  const handleSelectEvent = (event) => setEventoSeleccionado(event);
  const handleCloseModal = () => setEventoSeleccionado(null);

  const actualizarEstadoEvento = async (estadoDestino) => {
    if (!eventoSeleccionado?.id) return;
    setIsUpdating(true);
    try {
      const appointmentId = eventoSeleccionado.id;
      console.log("estado: ", estadoDestino);

      if (estadoDestino === "Cancelado") {
        const resp = await fetch(
          `${apiUrl}/api/Appointment/CancelAppointment?appointmentId=${appointmentId}`,
          { method: "POST" }
        );
        if (!resp.ok) throw new Error("Error al cancelar el turno");
      }

      if (estadoDestino === "Cerrado") {
        const resp = await fetch(
          `${apiUrl}/api/Appointment/CompleteAppointment?appointmentId=${appointmentId}`,
          { method: "POST" }
        );
        if (!resp.ok) throw new Error("Error al completar el turno");
      }

      setEventos((prev) =>
        prev.map((ev) =>
          ev.id === appointmentId
            ? {
                ...ev,
                estado: estadoDestino,
                style: {
                  ...ev.style,
                  backgroundColor: obtenerColorPorEstado(estadoDestino),
                },
              }
            : ev
        )
      );

      setEventoSeleccionado((prev) =>
        prev ? { ...prev, estado: estadoDestino } : prev
      );

      obtenerReservas();
      handleCloseModal();
    } catch (e) {
      console.error(e);
      alert(`No se pudo actualizar el estado: ${e.message}`);
    } finally {
      setIsUpdating(false);
    }
  };

  const minHour = new Date(1970, 0, 1, 8, 0, 0);
  const maxHour = new Date(1970, 0, 1, 22, 0, 0);

  const handleConfirmDisable = async () => {
    try {
      const colaboradorId = sessionStorage.getItem("user");
      const payload = {
        userId: colaboradorId,
        startTime: moment(disableStart).format("YYYY-MM-DDTHH:mm:ss"),
        endTime: moment(disableEnd).format("YYYY-MM-DDTHH:mm:ss"),
      };

      const response = await fetch(
        `${apiUrl}/api/Agenda/MakeSlotsUnavailable`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) throw new Error("Error al deshabilitar los turnos");

      setShowDisableModal(false);
      setDisableStart("");
      setDisableEnd("");
      obtenerReservas();
    } catch (err) {
      console.error(err);
      alert("No se pudieron deshabilitar los turnos.");
    }
  };

  return (
    <div
      style={{ height: "85vh", padding: "1rem" }}
      className="agenda-container"
    >
      {/* Header responsive */}
      <Row className="align-items-center mb-3">
        <Col xs={12} md={6}>
          <h2 className="mb-2 mb-md-0">Agenda</h2>
        </Col>
        <Col xs={12} md={6}>
          <div className="d-flex flex-wrap gap-2 justify-content-md-end">
            <Button
              variant="outline-danger"
              size="sm"
              onClick={() => setShowDisableModal(true)}
            >
              Deshabilitar turno
            </Button>
            <Button
              variant="success"
              size="sm"
              onClick={() => setShowModalCrear(true)}
            >
              <FaPlus className="me-1" /> Crear Reserva
            </Button>
          </div>
        </Col>
      </Row>

      {/* Calendar */}
      <div style={{ height: "calc(100% - 80px)" }}>
        <Calendar
          localizer={localizer}
          events={eventos}
          startAccessor="start"
          endAccessor="end"
          defaultView="week"
          view={vistaActual}
          onView={setVistaActual}
          views={["month", "week", "day"]}
          date={fechaActual}
          onNavigate={setFechaActual}
          onSelectEvent={handleSelectEvent}
          style={{ height: "100%" }}
          min={minHour}
          max={maxHour}
          eventPropGetter={(event) => ({
            style: event.style,
          })}
          dayPropGetter={(date) => {
            if (date.getDay() === 0) {
              return {
                className: "dia-inhabilitado",
                style: {
                  backgroundColor: "#f8f9fa",
                  textDecoration: "line-through",
                  color: "#888",
                },
              };
            }
            return {};
          }}
        />
      </div>

      {/* Modal Detalle del Turno */}
      <Modal show={!!eventoSeleccionado} onHide={handleCloseModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            {eventoSeleccionado?.estado === "Unavailable"
              ? "Turnos deshabilitados"
              : "Detalle del turno"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {eventoSeleccionado && (
            <div>
              <p>
                <strong>Hora de inicio:</strong>{" "}
                {moment(eventoSeleccionado.start).format("HH:mm")}
              </p>
              <p>
                <strong>Colaborador:</strong> {eventoSeleccionado.colaborador}
              </p>
              <p>
                <strong>Estado:</strong>{" "}
                <Badge
                  bg={
                    eventoSeleccionado.estado === "Completed"
                      ? "success"
                      : eventoSeleccionado.estado === "Cancelled"
                      ? "secondary"
                      : "primary"
                  }
                >
                  {traducirEstado(eventoSeleccionado.estado)}
                </Badge>
              </p>
              {eventoSeleccionado.estado !== "Unavailable" && (
                <>
                  <p>
                    <strong>Cliente:</strong> {eventoSeleccionado.cliente}
                  </p>
                  <p>
                    <strong>Servicio:</strong> {eventoSeleccionado.servicio}
                  </p>
                  <p>
                    <strong>Duración:</strong> {eventoSeleccionado.duracion} min
                  </p>
                </>
              )}
            </div>
          )}
        </Modal.Body>
        <Modal.Footer className="d-flex flex-wrap gap-2">
          {/* <Button
            variant="outline-secondary"
            onClick={handleCloseModal}
            disabled={isUpdating}
            size="sm"
          >
            Cerrar
          </Button> */}
          <Button
            variant="outline-danger"
            disabled={isUpdating || eventoSeleccionado?.estado === "Cancelled"}
            onClick={() => {
              if (confirm("¿Cancelar este turno?"))
                actualizarEstadoEvento("Cancelado");
            }}
            size="sm"
          >
            {isUpdating ? "Cancelando..." : "Cancelar turno"}
          </Button>
          {eventoSeleccionado?.estado !== "Unavailable" && (
            <>
              <Button
                variant="outline-success"
                disabled={
                  isUpdating || eventoSeleccionado?.estado === "Completed"
                }
                onClick={() => {
                  if (confirm("¿Marcar como cerrado/realizado?"))
                    actualizarEstadoEvento("Cerrado");
                }}
                size="sm"
              >
                {isUpdating ? "Guardando..." : "Cerrar turno"}
              </Button>
            </>
          )}
        </Modal.Footer>
      </Modal>

      {/* Modal Deshabilitar Turnos */}
      <Modal
        show={showDisableModal}
        onHide={() => setShowDisableModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Deshabilitar turnos</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Inicio</Form.Label>
              <Form.Control
                type="datetime-local"
                value={disableStart}
                onChange={(e) => setDisableStart(e.target.value)}
                size="sm"
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>Fin</Form.Label>
              <Form.Control
                type="datetime-local"
                value={disableEnd}
                onChange={(e) => setDisableEnd(e.target.value)}
                size="sm"
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="outline-secondary"
            onClick={() => setShowDisableModal(false)}
            size="sm"
          >
            Cancelar
          </Button>
          <Button
            variant="danger"
            onClick={handleConfirmDisable}
            disabled={!disableStart || !disableEnd}
            size="sm"
          >
            Confirmar
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Modal Crear Reserva */}
      <ModalCrearReserva
        show={showModalCrear}
        handleClose={() => {
          setShowModalCrear(false);
          obtenerReservas();
        }}
      />
    </div>
  );
};

export default Agenda;
