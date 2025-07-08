import { useState, useEffect } from 'react';
import { Modal, Button, Form, Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import '../styles/modalEditarServicio.css';
import '../styles/userSelector.css'; // Usa el mismo estilo que en crear

const ModalEditarServicio = ({ show, handleClose, servicio, onServicioActualizado }) => {
    const [formData, setFormData] = useState({
        id: 0,
        name: '',
        description: '',
        duration: 0,
        price: 0,
        comission: 0,
        franchiseId: 0,
        userIds: []
    });

    const [usuarios, setUsuarios] = useState([]);
    const [loadingUsuarios, setLoadingUsuarios] = useState(false);
    const apiUrl = import.meta.env.VITE_API_URL;

    useEffect(() => {
        if (servicio && show) {
            const franchiseId = servicio.franchiseId;

            setFormData({
                ...servicio,
                userIds: servicio.userIds || [],
                franchiseId
            });

            fetchUsuarios(franchiseId);
        }
    }, [servicio, show]);

    const fetchUsuarios = async (franchiseId) => {
        try {
            setLoadingUsuarios(true);
            const res = await fetch(`${apiUrl}/api/Collaborator/GetByFranchiseId/${franchiseId}`);

            const data = await res.json();
            console.log("Respuesta cruda del backend:", data);

            if (res.ok && Array.isArray(data.colaboradores)) {
                setUsuarios(data.colaboradores);
            } else {
                toast.error("No se pudieron cargar los colaboradores");
            }
        } catch (error) {
            toast.error("Error al cargar usuarios");
        } finally {
            setLoadingUsuarios(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        const parsedValue = ["duration", "price", "comission"].includes(name) ? Number(value) : value;
        setFormData({ ...formData, [name]: parsedValue });
    };

    const toggleUsuario = (id) => {
        setFormData(prev => ({
            ...prev,
            userIds: prev.userIds.includes(id)
                ? prev.userIds.filter(uid => uid !== id)
                : [...prev.userIds, id]
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch(`${apiUrl}/api/Service/update`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await res.json();

            if (data.codigo === 200) {
                const resolvedUserNames = usuarios
                    .filter(u => formData.userIds.includes(u.id))
                    .map(u => u.name);

                onServicioActualizado({
                    ...formData,
                    userNames: resolvedUserNames,
                    franchiseName: servicio.franchiseName
                });

                toast.success("Servicio actualizado correctamente");
                handleClose();
            } else {
                toast.error(data.mensaje || "Ocurrió un error");
            }
        } catch (error) {
            console.error('Error al actualizar servicio:', error);
            toast.error("Ocurrió un error al actualizar el servicio");
        }
    };

    return (
        <Modal show={show} onHide={handleClose} centered size="lg">
            <Modal.Header closeButton>
                <Modal.Title>Editar Servicio</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                        <Form.Label>Nombre</Form.Label>
                        <Form.Control
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Descripción</Form.Label>
                        <Form.Control
                            type="text"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Duración (min)</Form.Label>
                        <Form.Control
                            type="number"
                            name="duration"
                            value={formData.duration}
                            onChange={handleChange}
                            required
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Precio</Form.Label>
                        <Form.Control
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            required
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Comisión (%)</Form.Label>
                        <Form.Control
                            type="number"
                            name="comission"
                            value={formData.comission}
                            onChange={handleChange}
                            required
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Seleccionar Barberos</Form.Label>
                        {loadingUsuarios ? (
                            <Spinner animation="border" size="sm" />
                        ) : (
                            <div className="user-cards-container">
                                {usuarios.map(user => (
                                    <div
                                        key={user.id}
                                        className={`user-card ${formData.userIds.includes(user.id) ? 'selected' : ''}`}
                                        onClick={() => toggleUsuario(user.id)}
                                    >
                                        <div className="avatar-circle">{user.name.charAt(0).toUpperCase()}</div>
                                        <p>{user.name}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </Form.Group>

                    <div className="d-flex justify-content-end">
                        <Button variant="secondary" onClick={handleClose} className="me-2">
                            Cancelar
                        </Button>
                        <Button variant="primary" type="submit">
                            Guardar cambios
                        </Button>
                    </div>
                </Form>
            </Modal.Body>
        </Modal>
    );
};

export default ModalEditarServicio;
