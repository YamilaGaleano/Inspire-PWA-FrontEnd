import {
  FaEdit,
  FaInfoCircle,
  FaPlus,
  FaTrash,
  FaEye,
  FaEyeSlash,
  FaClock,
  FaMapMarkerAlt,
  FaPhone,
} from "react-icons/fa";

const SucursalCard = ({ sucursal, onEditarInfo, onEditarHorario, onDetalle, onEliminar, onToggleVisibilidad }) => {
  const visible = sucursal.isVisible === "true";

  return (
    <div className="sucursal-card card h-100">
      <div className="img-container">
        <img
          src={sucursal.photo?.url || "https://via.placeholder.com/400x300?text=Sin+foto"}
          alt={sucursal.name}
        />
      </div>
      <div className="card-body d-flex flex-column justify-content-between h-100">
        <div>
          <h5 className="card-title">{sucursal.name}</h5>
          <p className="card-text">
            <FaMapMarkerAlt className="me-2 text-muted" />
            {sucursal.address}
          </p>
          <p className="card-text">
            <FaPhone className="me-2 text-muted" />
            {sucursal.phone}
          </p>
          {/* <span className={`badge ${visible ? "bg-success" : "bg-secondary"}`}>
            {visible ? "Visible" : "Oculta"}
          </span> */}
        </div>

        <div className="d-flex flex-wrap gap-2 mt-3">
          <button onClick={() => onEditarInfo(sucursal.id)} className="btn btn-sm btn-outline-primary">
            <FaEdit className="me-1" /> Editar Info
          </button>
          <button onClick={() => onEditarHorario(sucursal.id)} className="btn btn-sm btn-outline-warning">
            <FaClock className="me-1" /> Disponibilidad
          </button>
          <button onClick={() => onDetalle(sucursal.id)} className="btn btn-sm btn-outline-info">
            <FaInfoCircle className="me-1" /> Detalle
          </button>
          <button onClick={() => onEliminar(sucursal.id)} className="btn btn-sm btn-outline-danger">
            <FaTrash className="me-1" /> Eliminar
          </button>
          {/* <button
            onClick={() => onToggleVisibilidad(sucursal.id, visible)}
            className={`btn btn-sm ${visible ? "btn-outline-secondary" : "btn-outline-success"}`}
          >
            {visible ? <FaEyeSlash className="me-1" /> : <FaEye className="me-1" />}
            {visible ? "Ocultar" : "Mostrar"}
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default SucursalCard;
