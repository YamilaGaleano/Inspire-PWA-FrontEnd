import { useEffect, useMemo, useState } from "react";
import { Row, Col, Button, Modal, Form, InputGroup } from "react-bootstrap";
import { FaPlus, FaSearch, FaBoxOpen } from "react-icons/fa";
import { toast } from "react-toastify";
import { getAllProducts, deleteProduct } from "../api/productsApi";
import ModalCrearProducto from "./ModalCrearProducto";
import ModalEditarProducto from "./ModalEditarProducto";
import ProductoCard from "./ProductoCard";

export default function ProductosPage() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showCrear, setShowCrear] = useState(false);
  const [showEditar, setShowEditar] = useState(false);
  const [productoEditar, setProductoEditar] = useState(null);

  const [showEliminar, setShowEliminar] = useState(false);
  const [productoEliminar, setProductoEliminar] = useState(null);

  // Filtros
  const [q, setQ] = useState("");
  const [franchiseFilter, setFranchiseFilter] = useState("all");

  const refetch = async () => {
    try {
      const list = await getAllProducts();
      setProductos(list);
    } catch (e) {
      toast.error(e.message);
    }
  };

  useEffect(() => {
    (async () => {
      setLoading(true);
      await refetch();
      setLoading(false);
    })();
  }, []);

  // 🔒 Evitar elementos "undefined" en la cadena de render
  const productosSafe = useMemo(() => (productos || []).filter(Boolean), [productos]);

  const franquiciasUnicas = useMemo(() => {
    const set = new Set(
      productosSafe.map((p) => `${p.franchiseId}||${p.franchiseName ?? "Sin franquicia"}`)
    );
    return ["all||Todas", ...Array.from(set)];
  }, [productosSafe]);

  const filtrados = useMemo(() => {
    return productosSafe.filter((p) => {
      const byFranchise = franchiseFilter === "all" ? true : String(p.franchiseId) === franchiseFilter;
      const query = q.trim().toLowerCase();
      const byQuery = !query
        ? true
        : p.name?.toLowerCase().includes(query) || p.description?.toLowerCase().includes(query);
      return byFranchise && byQuery;
    });
  }, [productosSafe, franchiseFilter, q]);

  const abrirEditar = (p) => {
    setProductoEditar(p);
    setShowEditar(true);
  };

  const abrirEliminar = (p) => {
    setProductoEliminar(p);
    setShowEliminar(true);
  };

  const confirmarEliminar = async () => {
    try {
      await deleteProduct(productoEliminar.id);
      setProductos((prev) => prev.filter((x) => x && x.id !== productoEliminar.id));
      toast.success("Producto eliminado correctamente");
    } catch (e) {
      toast.error(e.message);
    } finally {
      setShowEliminar(false);
      setProductoEliminar(null);
    }
  };

  const onCreado = async () => {
    await refetch();
    setShowCrear(false);
  };

  const onActualizado = async (actualizado) => {
    // Si por cualquier motivo llega algo inválido, forzamos un re-fetch
    if (!actualizado || actualizado.id == null) {
      await refetch();
    } else {
      setProductos((prev) =>
        (prev || [])
          .map((p) => (p && p.id === actualizado.id ? actualizado : p))
          .filter(Boolean)
      );
    }
    setShowEditar(false);
    setProductoEditar(null);
  };

  return (
    <div className="productos-container">
      <div className="productos-header mb-3 d-flex justify-content-between align-items-center">
        <h2 className="mb-0">Productos</h2>
        <div className="d-flex gap-2 align-items-center">
          <InputGroup className="me-2" style={{ maxWidth: 360 }}>
            <InputGroup.Text>
              <FaSearch />
            </InputGroup.Text>
            <Form.Control
              placeholder="Buscar por nombre o descripción..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </InputGroup>

          <Form.Select
            style={{ maxWidth: 260 }}
            value={franchiseFilter}
            onChange={(e) => setFranchiseFilter(e.target.value)}
            aria-label="Filtrar por franquicia"
          >
            {franquiciasUnicas.map((x) => {
              const [id, name] = x.split("||");
              return (
                <option key={x} value={id === "all" ? "all" : id}>
                  {name}
                </option>
              );
            })}
          </Form.Select>

          <Button
            variant="success"
            className="btn-new-product d-inline-flex align-items-center gap-2 px-3 py-2"
            size="sm"
            onClick={() => setShowCrear(true)}
          >
            <FaPlus /> <span>Nuevo producto</span>
          </Button>
        </div>
      </div>

      {loading ? (
        <Row className="g-3">
          {[...Array(8)].map((_, i) => (
            <Col key={`skeleton-${i}`} xs={12} sm={6} md={4} lg={3}>
              <div className="producto-skeleton" />
            </Col>
          ))}
        </Row>
      ) : filtrados.length === 0 ? (
        <div className="text-center text-muted py-5">
          <FaBoxOpen size={40} className="mb-3" />
          <p className="mb-1">No hay productos para mostrar.</p>
          <Button variant="success" onClick={() => setShowCrear(true)}>
            Crear el primero
          </Button>
        </div>
      ) : (
        <Row className="g-3">
          {filtrados.map((p, i) => (
            <Col key={`prod-${p?.id ?? i}-${p?.franchiseId ?? "x"}`} xs={12} sm={6} md={4} lg={3}>
              <ProductoCard p={p} onEditar={abrirEditar} onEliminar={abrirEliminar} />
            </Col>
          ))}
        </Row>
      )}

      {/* Modal Eliminar */}
      <Modal show={showEliminar} onHide={() => setShowEliminar(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirmar eliminación</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          ¿Seguro que querés eliminar el producto <strong>{productoEliminar?.name}</strong>?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEliminar(false)}>
            Cancelar
          </Button>
          <Button variant="danger" onClick={confirmarEliminar}>
            Eliminar
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Modales Crear / Editar */}
      <ModalCrearProducto show={showCrear} onClose={() => setShowCrear(false)} onCreated={onCreado} />
      <ModalEditarProducto
        show={showEditar}
        onClose={() => setShowEditar(false)}
        producto={productoEditar}
        onUpdated={onActualizado}
      />
    </div>
  );
}
