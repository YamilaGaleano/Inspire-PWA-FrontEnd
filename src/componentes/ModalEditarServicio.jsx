import { useState, useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import '../styles/modalEditarServicio.css';
import { toast } from 'react-toastify';


const ModalEditarServicio = ({ show, handleClose, servicio, onServicioActualizado }) => {
    const [formData, setFormData] = useState({
        id: 0,
        name: '',
        description: '',
        duration: 0,
        price: 0,
        comission: 0,
        franchiseId: 0
    });

    const apiUrl = import.meta.env.VITE_API_URL;

    useEffect(() => {
        if (servicio) {
            const franchiseId = localStorage.getItem('franchiseId');
            setFormData({
                ...servicio,
                franchiseId: servicio.franchiseId || Number(franchiseId)
            });
        }
    }, [servicio]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        const parsedValue = ["duration", "price", "comission"].includes(name) ? Number(value) : value;
        setFormData({ ...formData, [name]: parsedValue });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            console.log("URL final:", `${apiUrl}api/Service/update`);
            console.log("Payload enviado:", formData);

            const res = await fetch(`${apiUrl}/api/Service/update`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await res.json();

            if (data.codigo === 200) {
                onServicioActualizado(formData); // <- actualiza en la tabla
                toast.success("Servicio actualizado correctamente");
                handleClose(); // <- cierra modal
            } else {
                toast.error(data.mensaje || "Ocurrió un error");
            }
        } catch (error) {
            console.error('Error al actualizar servicio:', error);
            toast.error("Ocurrió un error al actualizar el servicio");
        }
    };

    return (
        <Modal show={show} onHide={handleClose} centered>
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
