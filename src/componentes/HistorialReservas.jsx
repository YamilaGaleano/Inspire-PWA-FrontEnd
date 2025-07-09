import { useEffect, useState } from 'react';
import { Table, Form, Button } from 'react-bootstrap';
import { FaPlus } from 'react-icons/fa';
import ModalCrearReserva from './ModalCrearReserva';
import '../styles/ServiciosPage.css';
import { toast } from 'react-toastify';

const HistorialReservas = () => {
  const [reservas, setReservas] = useState([]);
  const [filtroFecha, setFiltroFecha] = useState('');
  const [filtroBarbero, setFiltroBarbero] = useState('');
  const [filtroServicio, setFiltroServicio] = useState('');
   const [showModalCrear, setShowModalCrear] = useState(false);
  const apiUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    obtenerReservas();
  }, []);

  const obtenerReservas = async () => {
    try {
      const params = new URLSearchParams();
      if (filtroBarbero) params.append('collaboratorId', filtroBarbero);
      if (filtroServicio) params.append('serviceId', filtroServicio);
      if (filtroFecha) params.append('date', filtroFecha);

      const response = await fetch(`${apiUrl}/api/Appointment/GetAppointmentsFiltered?${params.toString()}`);
      const data = await response.json();

      if (data.codigo === 200) {
        setReservas(data.appointmentSlots || []);
      } else {
        toast.error(data.mensaje || 'Error al obtener reservas');
      }
    } catch (error) {
      toast.error('Error al obtener reservas');
      console.error(error);
    }
  };

  const handleFiltrar = () => {
    obtenerReservas();
  };

  return (
    <div className="servicios-container">
      <div className="servicios-header mb-3">
        <h2>Reservas</h2>
      </div>

      {/* Filtros en línea */}
      <Form className="d-flex align-items-end gap-3 mb-4 flex-wrap">
        <Form.Group controlId="filtroFecha">
          <Form.Label>Fecha</Form.Label>
          <Form.Control
            type="date"
            value={filtroFecha}
            onChange={(e) => setFiltroFecha(e.target.value)}
          />
        </Form.Group>

        <Form.Group controlId="filtroBarbero">
          <Form.Label>Barbero (ID)</Form.Label>
          <Form.Control
            type="text"
            placeholder="ID del barbero"
            value={filtroBarbero}
            onChange={(e) => setFiltroBarbero(e.target.value)}
          />
        </Form.Group>

        <Form.Group controlId="filtroServicio">
          <Form.Label>Servicio (ID)</Form.Label>
          <Form.Control
            type="text"
            placeholder="ID del servicio"
            value={filtroServicio}
            onChange={(e) => setFiltroServicio(e.target.value)}
          />
        </Form.Group>

        <Button variant="primary" onClick={handleFiltrar}>
          Filtrar
        </Button>

        <Button variant="success" onClick={() => setShowModalCrear(true)}>
        <FaPlus className="me-2" /> Crear Reserva
        </Button>
      </Form>


      <Table bordered hover responsive className="servicios-table">
        <thead className="table-header">
          <tr>
            <th>Fecha</th>
            <th>Hora</th>
            <th>Barbero</th>
            <th>Servicio</th>
            <th>Cliente</th>
          </tr>
        </thead>
        <tbody>
          {reservas.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center">No hay reservas</td>
            </tr>
          ) : (
            reservas.map((r) => (
              <tr key={r.appointmentID}>
                <td>{new Date(r.appointmentDate).toLocaleDateString()}</td>
                <td>{new Date(r.appointmentDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                <td>{r.collaboratorName}</td>
                <td>{r.serviceName}</td>
                <td>{r.clientName || "No asignado"}</td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

            {/* Modal para crear reserva */}
      <ModalCrearReserva
        show={showModalCrear}
        handleClose={() => {
          setShowModalCrear(false);
          obtenerReservas(); // refresca la tabla al cerrar el modal
        }}
      />
    </div>
  );
};

export default HistorialReservas;
