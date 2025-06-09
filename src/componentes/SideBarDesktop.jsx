// componentes/DesktopSidebar.jsx
import Sidebar from './SideBar';

const SidebarDesktop = () => {
  return (
    <div className="d-none d-md-block admin-sidebar">
      <Sidebar />
    </div>
  );
};

export default SidebarDesktop;
