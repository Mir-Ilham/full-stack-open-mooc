import { useState } from 'react'
import { loginHelper } from '../reducers/userReducer'
import { useDispatch } from 'react-redux'
import { setNotification } from '../reducers/notificationReducer'

import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import Card from 'react-bootstrap/Card'

const LoginForm = () => {
  const dispatch = useDispatch()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async (event) => {
    event.preventDefault()

    try {
      await dispatch(loginHelper(username, password))
      setUsername('')
      setPassword('')

      dispatch(setNotification('Login successful', 'success', 5))
    } catch {
      dispatch(setNotification('wrong credentials', 'error', 5))
    }
  }

  return (
    <Card className="shadow mx-auto" style={{ width: 500 }}>
      <Card.Body>
        <Card.Title>Login</Card.Title>

        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3">
            <Form.Label>Username</Form.Label>
            <Form.Control
              type="text"
              value={username}
              onChange={({ target }) => setUsername(target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              value={password}
              onChange={({ target }) => setPassword(target.value)}
            />
          </Form.Group>

          <Button variant="primary" type="submit">
            login
          </Button>
        </Form>
      </Card.Body>
    </Card>
  )
}

export default LoginForm
