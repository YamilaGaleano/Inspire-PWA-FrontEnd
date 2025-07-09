import { useEffect, useState } from 'react';
import { Table, Button, Modal } from 'react-bootstrap';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import '../styles/ServiciosPage.css';
import ModalEditarServicio from './ModalEditarServicio';
import ModalCrearServicio from './ModalCrearServicio';
import { toast } from 'react-toastify';

const ServiciosPage = () => {
    const [servicios, setServicios] = useState([]);
    const [showModalEliminar, setShowModalEliminar] = useState(false);
    const [servicioAEliminar, setServicioAEliminar] = useState(null);
    const [showModalEditar, setShowModalEditar] = useState(false);
    const [servicioSeleccionado, setServicioSeleccionado] = useState(null);
    const [showModalCrear, setShowModalCrear] = useState(false);

    const apiUrl = import.meta.env.VITE_API_URL;
    const franchiseId = localStorage.getItem('franchiseId');

    useEffect(() => {
        if (!franchiseId) return;

        fetch(`${apiUrl}/api/Service/GetByFranchiseId/${franchiseId}`)
            .then(res => res.json())
            .then(data => {
                if (data.codigo === 200) {
                    setServicios(data.servicios);
                } else {
                    console.error(data.mensaje);
                }
            })
            .catch(err => console.error("Error al obtener servicios:", err));
    }, [franchiseId]);

    const abrirModalEliminar = (servicio) => {
        setServicioAEliminar(servicio);
        setShowModalEliminar(true);
    };

    const confirmarEliminacion = async () => {
        try {
            const res = await fetch(`${apiUrl}/api/Service/delete/${servicioAEliminar.id}`, {
                method: "DELETE"
            });

            const data = await res.json();

            if (data.codigo === 200) {
                setServicios(servicios.filter(s => s.id !== servicioAEliminar.id));
                toast.success("Servicio eliminado correctamente");
            } else {
                toast.error(data.mensaje || "Error al eliminar el servicio");
            }
        } catch (err) {
            console.error("Error al eliminar servicio:", err);
        } finally {
            setShowModalEliminar(false);
            setServicioAEliminar(null);
        }
    };

    const handleEditar = (servicio) => {
        setServicioSeleccionado(servicio);
        setShowModalEditar(true);
    };

    const handleServicioActualizado = (servicioActualizado) => {
        setServicios(prev =>
            prev.map(s => s.id === servicioActualizado.id ? servicioActualizado : s)
        );
        setShowModalEditar(false);
    };

    const handleServicioCreado = (nuevoServicio) => {
        setServicios(prev => [...prev, nuevoServicio]);
    };

    return (
        <div className="servicios-container">
            <div className="servicios-header mb-3">
                <h2>Servicios</h2>
                <Button variant="success" onClick={() => setShowModalCrear(true)}>
                    <FaPlus className="me-2" /> Nuevo servicio
                </Button>
            </div>

            <Table bordered hover responsive className="servicios-table">
                <thead className="table-header">
                    <tr>
                        <th>Nombre</th>
                        <th className="numeric">Precio</th>
                        <th className="numeric">Duración</th>
                        <th className="numeric">Comisión</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {servicios.map(s => (
                        <tr key={s.id}>
                            <td>{s.name}</td>
                            <td className="numeric">${s.price}</td>
                            <td className="numeric">{s.duration} min</td>
                            <td className="numeric">
                                {s.comission > 0 ? `${s.comission}%` : "Sin comisión"}
                            </td>
                            <td>
                                <Button
                                    className="me-2 action-btn btn-editar"
                                    size="sm"
                                    onClick={() => handleEditar(s)}
                                >
                                    <FaEdit className="me-1" /> Editar
                                </Button>
                                <Button
                                    className="action-btn btn-eliminar"
                                    size="sm"
                                    onClick={() => abrirModalEliminar(s)}
                                >
                                    <FaTrash className="me-1" /> Eliminar
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            {/* Modal confirmación de eliminación */}
            <Modal show={showModalEliminar} onHide={() => setShowModalEliminar(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Confirmar eliminación</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    ¿Estás segura de que querés eliminar el servicio <strong>{servicioAEliminar?.name}</strong>?
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowModalEliminar(false)}>Cancelar</Button>
                    <Button variant="danger" onClick={confirmarEliminacion}>Eliminar</Button>
                </Modal.Footer>
            </Modal>

            <ModalEditarServicio
                show={showModalEditar}
                handleClose={() => setShowModalEditar(false)}
                servicio={servicioSeleccionado}
                onServicioActualizado={handleServicioActualizado}
            />

            <ModalCrearServicio
                show={showModalCrear}
                handleClose={() => setShowModalCrear(false)}
                onServicioCreado={handleServicioCreado}
            />
        </div>
    );
};

export default ServiciosPage;