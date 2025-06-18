import { useState } from 'react';;
import HeaderAdmin from './HeaderAdmin.jsx';
import SideBarMobile from './SideBarMobile.jsx';
import SideBarDesktop from './SideBarDesktop.jsx';


const HomePageAdmin = ({ children }) => {
  const [showSidebar, setShowSidebar] = useState(false);

  const handleClose = () => setShowSidebar(false);
  const handleShow = () => setShowSidebar(true);

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Header */}
     <HeaderAdmin handleShow={handleShow} />
      {/* Sidebar mobile */}
      <SideBarMobile show={showSidebar} handleClose={handleClose} />

      {/* Contenido con sidebar visible en desktop */}
      <div className="d-flex flex-grow-1">
        <SideBarDesktop/>
        <div className="admin-content flex-grow-1 p-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export default HomePageAdmin;
