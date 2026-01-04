import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'

import { logoutHelper } from '../reducers/userReducer'
import { setNotification } from '../reducers/notificationReducer'

import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import Button from 'react-bootstrap/Button'

const Navigation = () => {
  const dispatch = useDispatch()
  const linkStyle = { padding: '20px', color: '#57daf1ff' }
  const user = useSelector(({ user }) => user)

  const handleLogout = () => {
    dispatch(logoutHelper())

    dispatch(setNotification('Logout successful', 'success', 5))
  }

  return (
    <Navbar
      className="mt-3 mb-3"
      collapseOnSelect
      expand="lg"
      bg="dark"
      variant="dark"
    >
      <Navbar.Toggle aria-controls="responsive-navbar-nav" />
      <Navbar.Collapse id="responsive-navbar-nav">
        <Nav className="me-auto">
          <Nav.Link as="span">
            <Link style={linkStyle} to="/">
              Home
            </Link>
          </Nav.Link>

          <Nav.Link href="#" as="span">
            <Link style={linkStyle} to="/users">
              Users
            </Link>
          </Nav.Link>

          <Nav.Link href="#" as="span">
            <Link style={linkStyle} to="/blogs">
              Blogs
            </Link>
          </Nav.Link>

          <Nav.Link href="#" as="span">
            <em style={linkStyle}>{user.username} logged in</em>
          </Nav.Link>

          <Button variant="outline-info" onClick={() => handleLogout()}>
            Logout
          </Button>
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  )
}

export default Navigation
