import { Link } from 'react-router-dom'
import './index.css'

const PageNotFoundComponent = () => {
  return (
    <div className="not-found-container">
      <img
        src="https://res.cloudinary.com/dks49v58x/image/upload/v1647427210/Group_7522_r5q9q4.png"
        alt="not found"
        className="not-found-image"
      />
      <h1 className="not-found-heading">Page Not Found</h1>
      <p className="not-found-description">
        we are sorry, the page you requested could not be found
      </p>
      <Link to="/" className="go-home-link">
        <button type="button" className="go-home-button">
          Go Back to Home
        </button>
      </Link>
    </div>
  )
}

export default PageNotFoundComponent

