import { useState, useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { toast } from 'react-toastify';
import '../styles/modalCrearServicio.css';

const ModalCrearServicio = ({ show, handleClose, onServicioCreado }) => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        duration: 0,
        price: 0,
        comission: 0
    });

    const apiUrl = import.meta.env.VITE_API_URL;
    const franchiseId = localStorage.getItem('franchiseId');

    useEffect(() => {
        if (show) {
            setFormData({
                name: '',
                description: '',
                duration: 0,
                price: 0,
                comission: 0
            });
        }
    }, [show]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        const parsedValue = ["duration", "price", "comission"].includes(name) ? Number(value) : value;
        setFormData({ ...formData, [name]: parsedValue });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const servicioNuevo = {
            ...formData,
            id: 0,
            franchiseId: Number(franchiseId)
        };

        try {
            const res = await fetch(`${apiUrl}/api/Service/create`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(servicioNuevo)
            });

            const data = await res.json();

            if (data.codigo === 200) {
                onServicioCreado(data.servicio); // ← viene con ID del backend
                toast.success("Servicio creado correctamente");
                handleClose();
            } else {
                toast.error(data.mensaje);
            }
        } catch (error) {
            console.error('Error al crear servicio:', error);
            toast.error("Ocurrió un error al crear el servicio");
        }
    };

    return (
        <Modal show={show} onHide={handleClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>Nuevo Servicio</Modal.Title>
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

                    <div className="d-flex justify-content-end">
                        <Button variant="secondary" onClick={handleClose} className="me-2">
                            Cancelar
                        </Button>
                        <Button variant="success" type="submit">
                            Crear servicio
                        </Button>
                    </div>
                </Form>
            </Modal.Body>
        </Modal>
    );
};

export default ModalCrearServicio;
