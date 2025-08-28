import { useEffect, useState } from "react";
import { Modal, Button, Form, Row, Col, InputGroup } from "react-bootstrap";
import { toast } from "react-toastify";
import { updateProduct } from "../api/productsApi";
import { FaSave } from "react-icons/fa";

export default function ModalEditarProducto({ show, onClose, producto, onUpdated }) {
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (producto) {
      setForm({
        id: producto.id,
        name: producto.name ?? "",
        description: producto.description ?? "",
        price: producto.price ?? 0,
        comission: producto.comission ?? 0,
        stock: producto.stock ?? 0,
        franchiseId: producto.franchiseId ?? 0,
        franchiseName: producto.franchiseName ?? null
      });
    } else {
      setForm(null);
    }
  }, [producto]);

  if (!form) return null;

  const onChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name?.trim()) return toast.error("El nombre es obligatorio");
    if (form.price === "" || Number(form.price) < 0) return toast.error("Precio inválido");
    if (form.comission === "" || Number(form.comission) < 0) return toast.error("Comisión inválida");
    if (form.stock === "" || Number.isNaN(Number(form.stock))) return toast.error("Stock inválido");
    if (!form.franchiseId) return toast.error("Seleccioná una franquicia");

    const payload = {
      id: Number(form.id),
      name: form.name.trim(),
      description: form.description?.trim() || null,
      price: Number(form.price),
      comission: Number(form.comission),
      stock: Number(form.stock),
      franchiseId: Number(form.franchiseId),
      franchiseName: form.franchiseName ?? null
    };

    try {
      setSaving(true);
      const actualizado = await updateProduct(payload.id, payload);
      toast.success("Producto actualizado");
      onUpdated(actualizado);  
    } catch (e) {
      toast.error(e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal show={show} onHide={onClose} centered>
      <Form onSubmit={onSubmit}>
        <Modal.Header closeButton><Modal.Title>Editar producto</Modal.Title></Modal.Header>
        <Modal.Body>
          <Row className="g-2">
            <Col xs={12}>
              <Form.Label>Nombre *</Form.Label>
              <Form.Control name="name" value={form.name} onChange={onChange} />
            </Col>
            <Col xs={12}>
              <Form.Label>Descripción</Form.Label>
              <Form.Control as="textarea" rows={2} name="description" value={form.description} onChange={onChange} />
            </Col>
            <Col md={6}>
              <Form.Label>Precio *</Form.Label>
              <InputGroup>
                <InputGroup.Text>$</InputGroup.Text>
                <Form.Control type="number" step="0.01" name="price" value={form.price} onChange={onChange} />
              </InputGroup>
            </Col>
            <Col md={6}>
              <Form.Label>Comisión (%) *</Form.Label>
              <Form.Control type="number" step="0.01" name="comission" value={form.comission} onChange={onChange} />
            </Col>
            <Col md={6}>
              <Form.Label>Stock *</Form.Label>
              <Form.Control type="number" name="stock" value={form.stock} onChange={onChange} />
            </Col>
            <Col md={6}>
              <Form.Label>Franquicia *</Form.Label>
              <Form.Control type="number" name="franchiseId" value={form.franchiseId} onChange={onChange} />
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onClose}>Cancelar</Button>
          <Button variant="warning" type="submit" disabled={saving}>
            <FaSave className="me-2" /> {saving ? "Guardando..." : "Guardar cambios"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
