import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'

// Reads the name out of the JWT payload (the middle section of the token).
const getUserName = (token) => {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]))
    return payload.name
  } catch {
    return null
  }
}

const NavBar = () => {
  const navigate = useNavigate()
  useLocation() // re-render the navbar on every page change so the links stay current

  const token = localStorage.getItem('accessToken')
  const isLoggedIn = !!token
  const userName = isLoggedIn ? getUserName(token) : null

  function handleLogout() {
    localStorage.removeItem('accessToken')
    navigate('/login')
  }

  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark">
      <div className="container-fluid page-container">
        <Link className="navbar-brand" to="/">
          Aurora CS Course Scheduler
        </Link>
        <div className="navbar-nav ms-auto align-items-center">
          {userName && <span className="navbar-text me-3">Welcome, {userName}</span>}
          <NavLink className="nav-link" to="/" end>
            Home
          </NavLink>
          <NavLink className="nav-link" to="/about">
            About
          </NavLink>
          {isLoggedIn
            ? <button type="button" className="nav-link btn btn-link" onClick={handleLogout}>Logout</button>
            : <NavLink className="nav-link" to="/login">Login</NavLink>
          }
          <NavLink className="nav-link" to="/register">
            Register
          </NavLink>
        </div>
      </div>
    </nav>
  )
}

export default NavBar
