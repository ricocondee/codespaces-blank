import HeaderStyles from '../styles/Header.module.css'
import Logo from '../assets/GE_SVG_COLOR.svg'
import { TbMenu2 } from 'react-icons/tb'
import { ShoppingCart, Heart, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';

const Header = () => {
  const { totalItems } = useCart();
  const { user } = useUser();

  const handleLinkClick = () => {
    // Close the menu by unchecking the checkbox
    const checkbox = document.getElementById('menu');
    if (checkbox) {
      checkbox.checked = false;
    }
  };

  return (
    <header className={HeaderStyles.container}>
      <div className={HeaderStyles.logo__container}>
        <Link to="/" onClick={handleLinkClick}>
          <img src={Logo} alt="Logo de G&eacute;nesis Electric"/>
        </Link>
      </div>
      <input type="checkbox" name="menu" id="menu" />
        <label className={HeaderStyles.menu} htmlFor="menu">
          <TbMenu2 />
        </label>
        <nav>
            <div className={HeaderStyles.mobileMenuHeader}>
              <div className={HeaderStyles.mobileLogo}>
                <img src={Logo} alt="Logo de G&eacute;nesis Electric"/>
              </div>
              <button
                className={HeaderStyles.closeButton}
                onClick={() => {
                  const checkbox = document.getElementById('menu');
                  if (checkbox) checkbox.checked = false;
                }}
                aria-label="Cerrar menú"
              >
                ×
              </button>
            </div>
            <ul>
                <li><Link to="/" onClick={handleLinkClick}>Inicio</Link></li>
                <li><a href="/#about" onClick={handleLinkClick}>Nosotros</a></li>
                <li><a href="/#services" onClick={handleLinkClick}>Servicios</a></li>
                <li><Link to="/products" onClick={handleLinkClick}>Productos</Link></li>
                <li><Link to="/btu-calculator" onClick={handleLinkClick}>Calculadora BTU</Link></li>
                <li><a href="/#contact" onClick={handleLinkClick}>Contacto</a></li>
            </ul>
        </nav>
        <div className={HeaderStyles.overlay} onClick={() => {
          const checkbox = document.getElementById('menu');
          if (checkbox) checkbox.checked = false;
        }}></div>
        <div className={HeaderStyles.icons__container}>
          {user ? (
            <Link to="/profile" onClick={handleLinkClick}><User /></Link>
          ) : (
            <Link to="/login" onClick={handleLinkClick}><User /></Link>
          )}
          <Link to="/favorites" onClick={handleLinkClick}><Heart /></Link>
          <Link to="/cart" className={HeaderStyles.cart__icon} onClick={handleLinkClick}>
            <ShoppingCart />
            {totalItems > 0 && <span className={HeaderStyles.cart__badge}>{totalItems}</span>}
          </Link>
        </div>
    </header>
  )
}

export default Header;
