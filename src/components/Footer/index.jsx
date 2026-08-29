import { FaGoogle, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa'
import './index.css'

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-icons-container">
        <button type="button" className="footer-icon-btn" aria-label="Google">
          <FaGoogle className="footer-icon" />
        </button>
        <button type="button" className="footer-icon-btn" aria-label="Twitter">
          <FaTwitter className="footer-icon" />
        </button>
        <button type="button" className="footer-icon-btn" aria-label="Instagram">
          <FaInstagram className="footer-icon" />
        </button>
        <button type="button" className="footer-icon-btn" aria-label="YouTube">
          <FaYoutube className="footer-icon" />
        </button>
      </div>
      <p className="contact-us-text">Contact us</p>
    </footer>
  )
}

export default Footer
