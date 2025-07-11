import { useState, useEffect } from "react";
import { Modal, Button, Form, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";

const ModalCrearColaborador = ({ show, handleClose, onColaboradorCreado }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    newphoto: "",
    franchiseId: null,
    agenda: null,
    services: [],
  });

  const [franchises, setFranchises] = useState([]);
  const [servicios, setServicios] = useState([]);
  const [loadingServicios, setLoadingServicios] = useState(false);

  const apiUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    if (show) {
      resetForm();
      fetchFranchises();
    }
  }, [show]);

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      password: "",
      phone: "",
      newphoto: "",
      franchiseId: null,
      agenda: null,
      services: [],
    });
    setServicios([]);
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

  const fetchServicios = async (franchiseId) => {
    try {
      setLoadingServicios(true);
      setServicios([]);

      const res = await fetch(
        `${apiUrl}/api/Services/GetByFranchiseId/${franchiseId}`
      );
      const data = await res.json();

      if (res.ok && data.codigo === 200) {
        const servicios = Array.isArray(data.servicios) ? data.servicios : [];
        setServicios(servicios);
      }
    } catch {
      toast.error("Error al cargar los servicios");
    } finally {
      setLoadingServicios(false);
    }
  };

  const handleFranchiseChange = (e) => {
    const id = e.target.value === "" ? null : Number(e.target.value);

    const selected = franchises.find((f) => f.id === id);
    setFormData((prev) => ({
      ...prev,
      franchiseId: id,
      franchiseName: selected?.name || "",
      userIds: [], // reset user selection
    }));
    fetchServicios(id);
  };

  const toggleServicio = (id) => {
        setFormData(prev => ({
            ...prev,
            serviceIds: prev.serviceIds.includes(id)
                ? prev.serviceIds.filter(sid => sid !== id)
                : [...prev.serviceIds, id]
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const colaboradorNuevo = {
            ...formData,
            id: 0
        };

        try{
            const res = await fetch(`${apiUrl}/api/Collaborator/Create`,{
                method: "POST",
                headers: {'Content-Type': 'application/json'},
                body : JSON.stringify(colaboradorNuevo)
            });

            const data = await res.json();

            if(data.codigo === 200){
                onColaboradorCreado();
                toast.success("Colaborador creado correctamente");
                handleClose();
            } else {
                toast.error(data.mensaje || "Ocurrio un error")
            }
        } catch (error) {
            toast.error("Ocurrio un error al crear el colaborador");
        }
    };

    return (
        <Modal show={show} onHide={handleClose} centered size="lg">
            <Modal.Header closeButton>
                <Modal.Title>Nuevo Colaborador</Modal.Title>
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
                        <Form.Label>Email</Form.Label>
                        <Form.Control type="text" name="email" value={formData.email} onChange={handleChange} required />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Contraseña</Form.Label>
                        <Form.Control type="password" name="password" value={formData.password} onChange={handleChange} required />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Phone</Form.Label>
                        <Form.Control type="tel" name="phone" value={formData.phone} onChange={handleChange} />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Comisión (%)</Form.Label>
                        <Form.Control type="number" name="comission" value={formData.comission} onChange={handleChange} required />
                    </Form.Group>

                    {/* {formData.franchiseId && (
                        <Form.Group className="mb-3">
                            <Form.Label>Seleccionar Colaboradores</Form.Label>
                            {loadingUsuarios ? (
                                <Spinner animation="border" size="sm" />
                            ) : usuarios.length === 0 ? (
                                <p className="text-muted">No hay colaboradores disponibles para esta sucursal.</p>
                            ) : (
                                <div className="user-cards-container">
                                    {colaboradores.map(c => (
                                        <div
                                            key={c.id}
                                            className={`collaborator-card ${formData.s.includes(user.id) ? 'selected' : ''}`}
                                            onClick={() => toggleServicio(user.id)}
                                        >
                                            <div className="avatar-circle">{user.name.charAt(0).toUpperCase()}</div>
                                            <p>{user.name}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </Form.Group>
                    )} */}

                    <div className="d-flex justify-content-end">
                        <Button variant="secondary" onClick={handleClose} className="me-2">Cancelar</Button>
                        <Button variant="success" type="submit">Crear colaborador</Button>
                    </div>
                </Form>
            </Modal.Body>
        </Modal>
    );
};

export default ModalCrearColaborador;