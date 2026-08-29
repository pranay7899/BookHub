import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import Cookies from 'js-cookie'
import { FiMenu, FiX } from 'react-icons/fi'
import './index.css'

const HeaderComponent = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', { replace: true })
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(prev => !prev)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  const activePath = location.pathname

  return (
    <nav className="header-nav-container">
      <div className="header-content">
        <div className="header-logo-container">
          <Link to="/" onClick={closeMobileMenu} className="header-logo-link">
            <img
              src="https://assets.ccbp.in/frontend/react-js/book-hub-img.png"
              alt="website logo"
              className="header-website-logo"
            />
            <span className="logo-brand-text">
              Book<span className="logo-accent">Hub</span>
            </span>
          </Link>
        </div>

        <div className="desktop-nav-menu">
          <ul className="nav-links-list">
            <li className="nav-item">
              <Link
                to="/"
                className={`nav-link ${activePath === '/' ? 'active-link' : ''}`}
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/shelf"
                className={`nav-link ${activePath === '/shelf' ? 'active-link' : ''}`}
              >
                Bookshelves
              </Link>
            </li>
          </ul>
          <button
            type="button"
            className="logout-desktop-btn"
            onClick={onClickLogout}
          >
            Logout
          </button>
        </div>

        <div className="mobile-hamburger-container">
          <button
            type="button"
            className="hamburger-icon-btn"
            onClick={toggleMobileMenu}
            aria-label="Toggle Navigation"
          >
            {isMobileMenuOpen ? (
              <FiX className="menu-icon" />
            ) : (
              <FiMenu className="menu-icon" />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="mobile-nav-menu">
          <ul className="mobile-nav-links-list">
            <li className="mobile-nav-item">
              <Link
                to="/"
                className={`mobile-nav-link ${activePath === '/' ? 'active-link' : ''}`}
                onClick={closeMobileMenu}
              >
                Home
              </Link>
            </li>
            <li className="mobile-nav-item">
              <Link
                to="/shelf"
                className={`mobile-nav-link ${activePath === '/shelf' ? 'active-link' : ''}`}
                onClick={closeMobileMenu}
              >
                Bookshelves
              </Link>
            </li>
            <li className="mobile-nav-item">
              <button
                type="button"
                className="logout-mobile-btn"
                onClick={onClickLogout}
              >
                Logout
              </button>
            </li>
          </ul>
          <button
            type="button"
            className="mobile-close-btn"
            onClick={closeMobileMenu}
            aria-label="Close Navigation"
          >
            <FiX />
          </button>
        </div>
      )}
    </nav>
  )
}

export default HeaderComponent
