import { useEffect, useState } from 'react';
import { Table, Form, Button, Spinner  } from 'react-bootstrap';
import { FaPlus } from 'react-icons/fa';
import ModalCrearReserva from './ModalCrearReserva';
import '../styles/ServiciosPage.css';
import { toast } from 'react-toastify';

const HistorialReservas = () => {
  const [reservas, setReservas] = useState([]);
  const [filtroFecha, setFiltroFecha] = useState('');
  const [filtroBarbero, setFiltroBarbero] = useState('');
  const [filtroServicio, setFiltroServicio] = useState('');
  const [selectedFranchiseId, setSelectedFranchiseId] = useState('');
  const [franchises, setFranchises] = useState([]);
  const [barberos, setBarberos] = useState([]);
  const [servicios, setServicios] = useState([]);
  const [showModalCrear, setShowModalCrear] = useState(false);
  const [mensajeError, setMensajeError] = useState('No hay reservas');
  const [loadingReservas, setLoadingReservas] = useState(false);

  const apiUrl = import.meta.env.VITE_API_URL;
  const role = sessionStorage.getItem('rol');
  const isAdmin = role === 'Admin';

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  
  // Filtrar reservas que NO sean "Unavailable"
  const reservasFiltradas = reservas.filter(r => r.status !== 'Unavailable');
  const currentReservas = reservasFiltradas.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(reservasFiltradas.length / itemsPerPage);

  useEffect(() => {
    if (isAdmin) {
      obtenerFranchises();
    }
    obtenerReservas();
  }, []);

  useEffect(() => {
    if (selectedFranchiseId && isAdmin) {
      obtenerServiciosYBarberos(selectedFranchiseId);
    } else {
      setBarberos([]);
      setServicios([]);
    }
  }, [selectedFranchiseId]);

  const obtenerFranchises = async () => {
    try {
      const response = await fetch(`${apiUrl}/api/Franchise`);
      const data = await response.json();
      if (data.codigo === 200) {
        setFranchises(data.sucursales || []);
      } else {
        toast.error('Error al obtener franquicias');
      }
    } catch (error) {
      toast.error('Error al obtener franquicias');
      console.error(error);
    }
  };

  const obtenerServiciosYBarberos = async (franchiseId) => {
    try {
      const [servRes, barbRes] = await Promise.all([
        fetch(`${apiUrl}/api/Service/GetByFranchiseId/${franchiseId}`),
        fetch(`${apiUrl}/api/Collaborator/GetByFranchiseId/${franchiseId}`)
      ]);

      const serviciosData = await servRes.json();
      const barberosData = await barbRes.json();

      if (serviciosData.codigo === 200) setServicios(serviciosData.servicios || []);
      if (barberosData.codigo === 200) setBarberos(barberosData.colaboradores || []);
    } catch (err) {
      toast.error('Error al obtener servicios o barberos');
      console.error(err);
    }
  };

  const obtenerReservas = async () => {
    try {
      setLoadingReservas(true);
      const params = new URLSearchParams();
      
      // Si NO es Admin, siempre agregar el collaboratorId del usuario logueado
      if (!isAdmin) {
        const colaboradorId = sessionStorage.getItem('user');
        params.append('collaboratorId', colaboradorId);
      } else {
        // Solo si es Admin, aplicar los filtros de franquicia, barbero y servicio
        if (selectedFranchiseId) params.append('franchiseId', selectedFranchiseId);
        if (filtroBarbero) params.append('collaboratorId', filtroBarbero);
        if (filtroServicio) params.append('serviceId', filtroServicio);
      }
      
      if (filtroFecha) params.append('date', filtroFecha);

      const response = await fetch(`${apiUrl}/api/Appointment/GetAppointmentsFiltered?${params.toString()}`);
      const data = await response.json();

      if (data.codigo === 200) {
        setReservas(data.appointmentSlots || []);
      } else if (data.codigo === 400) {
        setReservas([]);
        setMensajeError(data.mensaje);
      } else {
        toast.error(data.mensaje || 'Error al obtener reservas');
      }
    } catch (error) {
      toast.error('Error al obtener reservas');
      console.error(error);
    } finally {
      setLoadingReservas(false);
    }
  };

  const handleFiltrar = () => {
    setCurrentPage(1);
    obtenerReservas();
  };

  const handleFranchiseChange = (franchiseId) => {
    setSelectedFranchiseId(franchiseId);
    setFiltroBarbero('');
    setFiltroServicio('');
    setBarberos([]);
    setServicios([]);
  };

  return (
    <div className="servicios-container">
      <div className="servicios-header mb-3">
        <h2>Historial de Reservas</h2>
      </div>

      <Form className="d-flex align-items-end gap-3 mb-4 flex-wrap">
        {/* Solo mostrar filtros de franquicia, barbero y servicio si es Admin */}
        {isAdmin && (
          <>
            <Form.Group controlId="filtroFranquicia">
              <Form.Label>Franquicia</Form.Label>
              <Form.Select value={selectedFranchiseId} onChange={(e) => handleFranchiseChange(e.target.value)}>
                <option value="">Seleccioná una franquicia</option>
                {franchises.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            {selectedFranchiseId && (
              <>
                <Form.Group controlId="filtroBarbero">
                  <Form.Label>Barbero</Form.Label>
                  <Form.Select value={filtroBarbero} onChange={(e) => setFiltroBarbero(e.target.value)}>
                    <option value="">Todos</option>
                    {barberos.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group controlId="filtroServicio">
                  <Form.Label>Servicio</Form.Label>
                  <Form.Select value={filtroServicio} onChange={(e) => setFiltroServicio(e.target.value)}>
                    <option value="">Todos</option>
                    {servicios.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </>
            )}
          </>
        )}

        {/* Filtro de fecha para todos los usuarios */}
        <Form.Group controlId="filtroFecha">
          <Form.Label>Fecha</Form.Label>
          <Form.Control 
            type="date" 
            value={filtroFecha} 
            onChange={(e) => setFiltroFecha(e.target.value)} 
          />
        </Form.Group>

        <Button variant="primary" onClick={handleFiltrar} disabled={loadingReservas}>
          {loadingReservas ? (
            <>
              <Spinner animation="border" size="sm" className="me-2" /> Filtrando...
            </>
          ) : (
            'Filtrar'
          )}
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
            {isAdmin && <th>Sucursal</th>}
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {reservasFiltradas.length === 0 ? (
            <tr>
              <td colSpan={isAdmin ? 7 : 6} className="text-center">
                {mensajeError}
              </td>
            </tr>
          ) : (
            currentReservas.map((r) => (
              <tr key={r.appointmentID}>
                <td>{new Date(r.appointmentDate).toLocaleDateString()}</td>
                <td>{r.appointmentTime}</td>
                <td>{r.collaboratorName}</td>
                <td>{r.serviceName}</td>
                <td>{r.clientName || 'No asignado'}</td>
                {isAdmin && <td>{r.franchiseName}</td>}
                <td>
                  <span className={`badge ${
                    r.status === 'Completed' ? 'bg-success' :
                    r.status === 'Cancelled' ? 'bg-secondary' :
                    r.status === 'Pending' ? 'bg-warning' :
                    'bg-primary'
                  }`}>
                    {r.status === 'Available' ? 'Disponible' :
                     r.status === 'Reserved' ? 'Reservado' :
                     r.status === 'Cancelled' ? 'Cancelado' :
                     r.status === 'Completed' ? 'Completado' :
                     r.status === 'Pending' ? 'Pendiente' : r.status}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      {/* Paginación */}
      {reservasFiltradas.length > itemsPerPage && (
        <div className="d-flex justify-content-center mt-3 flex-wrap gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <Button
              key={num}
              variant={num === currentPage ? 'primary' : 'outline-primary'}
              size="sm"
              onClick={() => setCurrentPage(num)}
            >
              {num}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistorialReservas;