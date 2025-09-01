import { Dropdown, Image } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const DropdownMenu = () => {
  const navigate = useNavigate();
  const photo = sessionStorage.getItem("profilePic") || "https://i.pravatar.cc/40";

  const handleProfileClick = () => {
    navigate('/Admin/perfil');
  };

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    sessionStorage.removeItem('rol');
    sessionStorage.removeItem('profilePic');
    navigate('/');
  };

  return (
    <Dropdown align="end">
      <Dropdown.Toggle variant="link" id="dropdown-user" className="p-0 border-0">
        <Image
            src={photo}
            roundedCircle
            width={40}
            height={40}
            alt="avatar"
          />
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item onClick={handleProfileClick}>Perfil</Dropdown.Item>
        <Dropdown.Item onClick={handleLogout}>Cerrar sesión</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default DropdownMenu;