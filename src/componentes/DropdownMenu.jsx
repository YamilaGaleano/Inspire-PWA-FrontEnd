import { Dropdown, Image } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const DropdownMenu = () => {
  const navigate = useNavigate();

  const handleProfileClick = () => {
    navigate('/Admin/perfil');
  };

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    navigate('/');
  };

  return (
    <Dropdown align="end">
      <Dropdown.Toggle variant="link" id="dropdown-user" className="p-0 border-0">
        <Image
            src="https://i.pravatar.cc/40"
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