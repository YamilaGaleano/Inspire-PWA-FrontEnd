import { FaHome, FaCalendarAlt, FaCut, FaUser, FaBoxOpen } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

const menuItems = [
  { to: '/admin/inicio', icon: <FaHome />, label: 'Inicio' },
  { to: '/admin/citas', icon: <FaCalendarAlt />, label: 'Citas' },
  { to: '/admin/servicios', icon: <FaCut />, label: 'Servicios' },
  { to: '/admin/productos', icon: <FaBoxOpen />, label: 'Productos' },
  { to: '/admin/empleados', icon: <FaUser />, label: 'Empleados' },
];

const SideBar = ({ onSelect }) => (
  <nav aria-label="Menú de navegación del panel admin">
    <ul className="sidebar-menu">
      {menuItems.map(({ to, icon, label }) => (
        <li key={to}>
          <NavLink
            to={to}
            onClick={onSelect}
            className={({ isActive }) =>
              isActive ? 'sidebar-link active' : 'sidebar-link'
            }
          >
            {icon}
            <span>{label}</span>
          </NavLink>
        </li>
      ))}
    </ul>
  </nav>
);

export default SideBar;
