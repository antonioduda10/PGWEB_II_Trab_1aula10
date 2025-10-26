import { NavLink } from 'react-router-dom'
import Wave from './Wave.jsx'
export default function Footer() {
  return (
    <footer className="footer">
      <hr className="divider" />
      <nav aria-label="Navegação do rodapé">
        <ul className="footer__nav">
          <li><NavLink to="/" className="footer__link">Home</NavLink></li>
          <li><NavLink to="/destinos" className="footer__link">Destinos</NavLink></li>
          <li><NavLink to="/ofertas" className="footer__link">Ofertas</NavLink></li>
          <li><NavLink to="/contato" className="footer__link">Contato</NavLink></li>
        </ul>
      </nav>
      <Wave />
    </footer>
  )
}
