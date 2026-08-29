import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const LoginPage = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showSubmitError, setShowSubmitError] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const navigate = useNavigate()

  const jwtToken = Cookies.get('jwt_token')
  if (jwtToken !== undefined) {
    return <Navigate to="/" replace />
  }

  const onChangeUsername = event => {
    setUsername(event.target.value)
  }

  const onChangePassword = event => {
    setPassword(event.target.value)
  }

  const onSubmitSuccess = token => {
    Cookies.set('jwt_token', token, { expires: 30 })
    navigate('/', { replace: true })
  }

  const onSubmitFailure = error => {
    setShowSubmitError(true)
    setErrorMsg(error)
  }

  const submitForm = async event => {
    event.preventDefault()
    setShowSubmitError(false)
    const userDetails = { username, password }
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch(url, options)
      const data = await response.json()
      if (response.ok === true) {
        onSubmitSuccess(data.jwt_token)
      } else {
        onSubmitFailure(data.error_msg)
      }
    } catch (err) {
      onSubmitFailure('Something went wrong. Please try again.')
    }
  }

  return (
    <div className="login-page-container">
      <div className="login-image-container">
        <img
          src="https://res.cloudinary.com/dks49v58x/image/upload/v1647426243/Rectangle_1467_3_1_1_m5y3ve.png"
          alt="website login"
          className="website-login-image"
        />
      </div>

      <div className="login-form-container">
        <form className="form-card" onSubmit={submitForm}>
          <div className="login-logo-container">
            <div className="login-logo-brand">
              <img
                src="https://assets.ccbp.in/frontend/react-js/book-hub-img.png"
                alt="login website logo"
                className="login-website-logo"
              />
              <span className="logo-brand-text">
                Book<span className="logo-accent">Hub</span>
              </span>
            </div>
          </div>

          <div className="input-container">
            <label className="input-label" htmlFor="username">
              USERNAME*
            </label>
            <input
              type="text"
              id="username"
              className="input-field"
              value={username}
              onChange={onChangeUsername}
              placeholder="Username"
            />
          </div>

          <div className="input-container">
            <label className="input-label" htmlFor="password">
              PASSWORD*
            </label>
            <input
              type="password"
              id="password"
              className="input-field"
              value={password}
              onChange={onChangePassword}
              placeholder="Password"
            />
          </div>

          <button type="submit" className="login-button">
            Login
          </button>

          {showSubmitError && <p className="error-message">{errorMsg}</p>}
        </form>
      </div>
    </div>
  )
}

export default LoginPage

