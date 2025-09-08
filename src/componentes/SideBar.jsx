import { FaHome, FaCalendarAlt, FaCut, FaUser, FaBuilding, FaBoxOpen } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

const ALL_ITEMS = [
  { to: '/Admin/inicio',    icon: <FaHome />,       label: 'Inicio',     roles: ['admin','collaborator'] },
  { to: '/Admin/citas',     icon: <FaCalendarAlt />,label: 'Citas',      roles: ['admin', 'collaborator'] },
  { to: '/Admin/servicios', icon: <FaCut />,        label: 'Servicios',  roles: ['admin'] },
  { to: '/Admin/productos', icon: <FaBoxOpen />,    label: 'Productos',  roles: ['admin'] },
  { to: '/Admin/empleados', icon: <FaUser />,       label: 'Empleados',  roles: ['admin'] },
  { to: '/admin/sucursales', icon: <FaBuilding />, label: 'Sucursales',  roles: ['admin'] },
];

const SideBar = ({ onSelect }) => {
  const role = (sessionStorage.getItem('rol') || '').toLowerCase(); // <- sin alias, directo
  const menuItems = ALL_ITEMS.filter(i => i.roles.includes(role));

  return (
    <nav aria-label="Menú de navegación del panel admin">
      <ul className="sidebar-menu">
        {menuItems.map(({ to, icon, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              onClick={onSelect}
              className={({ isActive }) => (isActive ? 'sidebar-link active' : 'sidebar-link')}
            >
              {icon}
              <span>{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default SideBar;
