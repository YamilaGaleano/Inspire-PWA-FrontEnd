
const Footer =()=>{
    return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo */}
        <div className="footer-section logo">
          <img src="/logo-blanco.svg" alt="Inspire Barbería" className="footer-logo" />
          <p className="footer-description">Cuidando tu estilo desde 2024.</p>
        </div>

        {/* Menú */}
        <div className="footer-section">
          <h4>Menú</h4>
          <ul>
            <li><a href="#servicios">Servicios</a></li>
            <li><a href="#colaboradores">Colaboradores</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>
        </div>

        {/* Contacto */}
        <div className="footer-section">
          <h4>Contacto</h4>
          <ul>
            <li>📞 +598 1234 5678</li>
            <li>✉️ contacto@inspirebarberia.com</li>
            <li>📍 Montevideo, Uruguay</li>
          </ul>
        </div>

        {/* Sucursales */}
        <div className="footer-section">
          <h4>Sucursales</h4>
          <ul>
            <li>Sucursal Centro — 18 de Julio 1234</li>
            <li>Sucursal Parque — Av. Rivera 4567</li>
          </ul>
        </div>
      </div>
      </footer>)
}

export default Footer
