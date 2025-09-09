import { useState } from "react";
import { Modal, Button, Form, Row, Col, InputGroup } from "react-bootstrap";
import { toast } from "react-toastify";
import { createProduct } from "../api/productsApi";
import { FaSave } from "react-icons/fa";

export default function ModalCrearProducto({ show, onClose, onCreated }) {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    comission: "",
    stock: "",
    franchiseId: ""
  });
  const [saving, setSaving] = useState(false);

  const onChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    // Validaciones mínimas
    if (!form.name?.trim()) return toast.error("El nombre es obligatorio");
    if (!form.price || Number(form.price) < 0) return toast.error("Precio inválido");
    if (form.comission === "" || Number(form.comission) < 0) return toast.error("Comisión inválida");
    if (form.stock === "" || Number.isNaN(Number(form.stock))) return toast.error("Stock inválido");
    if (!form.franchiseId) return toast.error("Seleccioná una franquicia");

    const payload = {
      name: form.name.trim(),
      description: form.description?.trim() || null,
      price: Number(form.price),
      comission: Number(form.comission),
      stock: Number(form.stock),
      franchiseId: Number(form.franchiseId)
    };

    try {
      setSaving(true);
      const creado = await createProduct(payload);
      toast.success("Producto creado correctamente");
      onCreated();
      setForm({ name: "", description: "", price: "", comission: "", stock: "", franchiseId: "" });
    } catch (e) {
      toast.error(e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal show={show} onHide={onClose} centered>
      <Form onSubmit={onSubmit}>
        <Modal.Header closeButton><Modal.Title>Nuevo producto</Modal.Title></Modal.Header>
        <Modal.Body>
          <Row className="g-2">
            <Col xs={12}>
              <Form.Label>Nombre *</Form.Label>
              <Form.Control name="name" value={form.name} onChange={onChange} placeholder="Ej: Shampoo nutritivo" />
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
              <Form.Control type="number" name="franchiseId" value={form.franchiseId} onChange={onChange} placeholder="ID de la franquicia" />
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onClose}>Cancelar</Button>
          <Button variant="success" type="submit" disabled={saving}>
            <FaSave className="me-2" /> {saving ? "Guardando..." : "Guardar"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
