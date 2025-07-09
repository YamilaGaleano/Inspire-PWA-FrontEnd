import { useState, useEffect } from 'react';
import { Modal, Button, Form, Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import '../styles/modalCrearServicio.css';
import '../styles/userSelector.css';

const ModalCrearServicio = ({ show, handleClose, onServicioCreado }) => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        duration: 0,
        price: 0,
        comission: 0,
        franchiseId: null,
        franchiseName: '',
        userIds: []
    });

    const [franchises, setFranchises] = useState([]);
    const [usuarios, setUsuarios] = useState([]);
    const [loadingUsuarios, setLoadingUsuarios] = useState(false);

    const apiUrl = import.meta.env.VITE_API_URL;

    useEffect(() => {
        if (show) {
            resetForm();
            fetchFranchises();
        }
    }, [show]);

    const resetForm = () => {
        setFormData({
            name: '',
            description: '',
            duration: 0,
            price: 0,
            comission: 0,
            franchiseId: null,
            franchiseName: '',
            userIds: []
        });
        setUsuarios([]);
    };

    const fetchFranchises = async () => {
        try {
            const res = await fetch(`${apiUrl}/api/Franchise`);
            const data = await res.json();

            console.log("Respuesta de franquicias:", data);

            if (res.ok && data.codigo === 200 && Array.isArray(data.sucursales)) {
                setFranchises(data.sucursales);
            } else {
                toast.error("No se pudieron cargar las sucursales");
            }
        } catch {
            toast.error("Error al cargar las sucursales");
        }
    };


    const fetchUsuarios = async (franchiseId) => {
        try {
            setLoadingUsuarios(true);
            setUsuarios([]);

            const res = await fetch(`${apiUrl}/api/Collaborator/GetByFranchiseId/${franchiseId}`);
            const data = await res.json();

            if (res.ok && data.codigo === 200) {
                const colaboradores = Array.isArray(data.colaboradores) ? data.colaboradores : [];
                setUsuarios(colaboradores);
            }
        } catch {
            toast.error("Error al cargar los colaboradores");
        } finally {
            setLoadingUsuarios(false);
        }
    };



    const handleFranchiseChange = (e) => {
        const id = e.target.value === '' ? null : Number(e.target.value);

        const selected = franchises.find(f => f.id === id);
        setFormData(prev => ({
            ...prev,
            franchiseId: id,
            franchiseName: selected?.name || '',
            userIds: [] // reset user selection
        }));
        fetchUsuarios(id);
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

        const servicioNuevo = {
            ...formData,
            id: 0
        };

        try {
            const res = await fetch(`${apiUrl}/api/Service/create`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(servicioNuevo)
            });

            const data = await res.json();

            if (data.codigo === 200) {
                onServicioCreado();
                toast.success("Servicio creado correctamente");
                handleClose();
            } else {
                toast.error(data.mensaje || "Ocurrió un error");
            }
        } catch (error) {
            toast.error("Ocurrió un error al crear el servicio");
        }
    };

    return (
        <Modal show={show} onHide={handleClose} centered size="lg">
            <Modal.Header closeButton>
                <Modal.Title>Nuevo Servicio</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                        <Form.Label>Sucursal</Form.Label>
                        <Form.Select onChange={handleFranchiseChange} value={formData.franchiseId ?? ''} required>

                            <option value="">Seleccioná una sucursal</option>
                            {franchises.map(f => (
                                <option key={f.id} value={f.id}>{f.name}</option>
                            ))}
                        </Form.Select>
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Nombre</Form.Label>
                        <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} required />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Descripción</Form.Label>
                        <Form.Control type="text" name="description" value={formData.description} onChange={handleChange} />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Duración (min)</Form.Label>
                        <Form.Control type="number" name="duration" value={formData.duration} onChange={handleChange} required />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Precio</Form.Label>
                        <Form.Control type="number" name="price" value={formData.price} onChange={handleChange} required />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Comisión (%)</Form.Label>
                        <Form.Control type="number" name="comission" value={formData.comission} onChange={handleChange} required />
                    </Form.Group>

                    {formData.franchiseId && (
                        <Form.Group className="mb-3">
                            <Form.Label>Seleccionar Colaboradores</Form.Label>
                            {loadingUsuarios ? (
                                <Spinner animation="border" size="sm" />
                            ) : usuarios.length === 0 ? (
                                <p className="text-muted">No hay colaboradores disponibles para esta sucursal.</p>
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
                    )}

                    <div className="d-flex justify-content-end">
                        <Button variant="secondary" onClick={handleClose} className="me-2">Cancelar</Button>
                        <Button variant="success" type="submit">Crear servicio</Button>
                    </div>
                </Form>
            </Modal.Body>
        </Modal>
    );
};

export default ModalCrearServicio;
