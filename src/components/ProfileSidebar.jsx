
import { NavLink } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import styles from '../styles/ProfileSidebar.module.css';
import { Package, MapPin, Lock, CreditCard, Archive, Heart, LifeBuoy, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

const ProfileSidebar = () => {
  const { user, logout } = useUser();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className={styles.mobileMenuButton}
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className={styles.mobileOverlay}
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <div className={`${styles.sidebar} ${isMobileMenuOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.userInfo}>
          <h3>{user?.name} {user?.lastname}</h3>
          <p>{user?.email}</p>
        </div>
        <nav className={styles.navigation}>
          <ul>
            <li>
              <NavLink to="/profile/orders" className={({ isActive }) => isActive ? styles.active : ''} onClick={handleLinkClick}>
                <Package size={20} />
                <span>Mis Pedidos</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/profile/addresses" className={({ isActive }) => isActive ? styles.active : ''} onClick={handleLinkClick}>
                <MapPin size={20} />
                <span>Mis Direcciones</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/profile/security" className={({ isActive }) => isActive ? styles.active : ''} onClick={handleLinkClick}>
                <Lock size={20} />
                <span>Login & Seguridad</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/favorites" className={({ isActive }) => isActive ? styles.active : ''} onClick={handleLinkClick}>
                <Heart size={20} />
                <span>Mis Favoritos</span>
              </NavLink>
            </li>
          </ul>
        </nav>
        <div className={styles.bottomSection}>
          <NavLink to="/support" className={({ isActive }) => isActive ? styles.active : ''} onClick={handleLinkClick}>
            <LifeBuoy size={20} />
            <span>Soporte al Cliente</span>
          </NavLink>
          <button onClick={() => { logout(); handleLinkClick(); }} className={styles.logoutButton}>
            <LogOut size={20} />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default ProfileSidebar;
