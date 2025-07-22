import { useEffect, useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { Modal, Button } from 'react-bootstrap';

const localizer = momentLocalizer(moment);

const Agenda = () => {
  const [eventos, setEventos] = useState([]);
  const [eventoSeleccionado, setEventoSeleccionado] = useState(null);
  const [vistaActual, setVistaActual] = useState('week'); // 👈 Estado para controlar la vista activa
  // NUEVO: estado de la fecha visible
const [fechaActual, setFechaActual] = useState(new Date());

  const apiUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    obtenerReservas();
  }, []);

  const obtenerReservas = async () => {
    try {
      const colaboradorId = 4;
      const url = `${apiUrl}/api/Appointment/GetAppointmentsFiltered?collaboratorId=${colaboradorId}`;
      console.log("Llamando a:", url);

      const response = await fetch(url);

      if (!response.ok) {
        console.warn('No se pudieron obtener reservas. Status:', response.status);
        setEventos([]);
        return;
      }

      const data = await response.json();
      console.log("Respuesta de reservas:", data);

      if (data.codigo === 200 && Array.isArray(data.appointmentSlots)) {
        const hoy = new Date();
        const fechaLimite = new Date();
        fechaLimite.setMonth(fechaLimite.getMonth() + 1);

        const eventosFormateados = data.appointmentSlots
          .filter((r) => {
            const fechaReserva = new Date(r.appointmentDate);
            return fechaReserva >= hoy && fechaReserva <= fechaLimite;
          })
          .map((r) => {
            const start = new Date(r.appointmentDate);
            const end = new Date(start.getTime() + (r.duration || 30) * 60000);
            return {
              id: r.appointmentID,
              title: `${r.serviceName} con ${r.clientName || 'Cliente'}`,
              start,
              end,
              servicio: r.serviceName,
              cliente: r.clientName,
              estado: r.status || 'Confirmado',
              duracion: r.duration || 30
            };
          });

        setEventos(eventosFormateados);
      } else {
        setEventos([]);
      }

    } catch (error) {
      console.error('Error al obtener reservas:', error);
      setEventos([]);
    }
  };

  const handleSelectEvent = (event) => {
    setEventoSeleccionado(event);
  };

  const handleCloseModal = () => {
    setEventoSeleccionado(null);
  };

  return (
    <div style={{ height: '85vh', padding: '1rem' }}>
      <h2 className="mb-3">Agenda</h2>
      <Calendar
  localizer={localizer}
  events={eventos}
  startAccessor="start"
  endAccessor="end"
  defaultView="week"
  view={vistaActual}
  onView={setVistaActual}
  views={['month', 'week', 'day']}
  date={fechaActual}
  onNavigate={(date) => setFechaActual(date)}
  onSelectEvent={handleSelectEvent}
  style={{ height: '100%' }}
  min={new Date(1970, 1, 1, 10, 0, 0)}
  max={new Date(1970, 1, 1, 20, 1, 0)}
  dayPropGetter={(date) => {
    if (date.getDay() === 0) {
      return {
        className: 'dia-inhabilitado',
        style: {
          backgroundColor: '#f8f9fa',
          textDecoration: 'line-through',
          color: '#888'
        }
      };
    }
    return {};
  }}
/>




      <Modal show={!!eventoSeleccionado} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>Detalle del turno</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {eventoSeleccionado && (
            <div>
              <p><strong>Cliente:</strong> {eventoSeleccionado.cliente}</p>
              <p><strong>Servicio:</strong> {eventoSeleccionado.servicio}</p>
              <p><strong>Duración:</strong> {eventoSeleccionado.duracion} min</p>
              <p><strong>Hora de inicio:</strong> {eventoSeleccionado.start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
              <p><strong>Estado:</strong> {eventoSeleccionado.estado}</p>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>Cerrar</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Agenda;
