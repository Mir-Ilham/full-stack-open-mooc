import { useState, useEffect, useRef } from 'react'

import Togglable from './components/Togglable'
import LoginForm from './components/LoginForm'
import CreateBlogForm from './components/CreateBlogForm'
import Users from './components/Users'
import Blogs from './components/Blogs'

import { useSelector, useDispatch } from 'react-redux'
import { setNotification } from './reducers/notificationReducer'
import {
  initializeBlogs,
  addBlog,
  likeBlogHelper,
  deleteBlogHelper
} from './reducers/blogReducer'
import { loginHelper, logoutHelper, loginCheck } from './reducers/userReducer'

import { Routes, Route, Link } from 'react-router-dom'

const App = () => {
  const dispatch = useDispatch()

  const blogs = useSelector(({ blogs }) => blogs)
  const user = useSelector(({ user }) => user)
  const [notificationType, setNotificationType] = useState('success')
  const notification = useSelector(({ notification }) => notification)

  // States relating to login
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    dispatch(initializeBlogs())
  }, [dispatch])

  useEffect(() => {
    dispatch(loginCheck())
  }, [dispatch])

  const blogFormRef = useRef()

  const handleLogin = (event) => {
    event.preventDefault()

    try {
      dispatch(loginHelper(username, password))
      setUsername('')
      setPassword('')

      setNotificationType('success')
      dispatch(setNotification('Login successful', 5))
    } catch {
      setNotificationType('error')
      dispatch(setNotification('wrong credentials', 5))
    }
  }

  const handleLogout = () => {
    dispatch(logoutHelper())

    setNotificationType('success')
    dispatch(setNotification('Logout successful', 5))
  }

  const createBlog = (title, author, url) => {
    if (!author || !title || !url) {
      setNotificationType('error')
      dispatch(setNotification('Complete all blog entries', 5))
      return
    }

    try {
      blogFormRef.current.toggleVisibility()

      dispatch(addBlog({ title, author, url }))

      setNotificationType('success')
      dispatch(setNotification('New blog added', 5))
    } catch (exception) {
      setNotificationType('error')
      dispatch(setNotification(`Error: ${exception.message}`, 5))
    }
  }

  const likeBlog = (id, likes) => {
    try {
      dispatch(likeBlogHelper(id, likes))
    } catch (exception) {
      setNotificationType('error')
      dispatch(setNotification(`Error: ${exception.message}`, 5))
    }
  }

  const deleteBlog = (id) => {
    try {
      dispatch(deleteBlogHelper(id))

      setNotificationType('success')
      dispatch(setNotification('Blog deleted', 5))
    } catch (exception) {
      setNotificationType('error')
      dispatch(setNotification(`Error: ${exception.message}`, 5))
    }
  }

  return (
    <div>
      <h1>Blogs App</h1>

      {notification && <div className={notificationType}>{notification}</div>}

      <div>
        <Link to="/">Home</Link>
        <Link to="/users">Users</Link>
      </div>

      {user ? (
        <div>
          <div>
            {user.username} is logged in{' '}
            <button onClick={() => handleLogout()}>Logout</button>
          </div>

          <Togglable buttonLabel="Create new blog" ref={blogFormRef}>
            <CreateBlogForm createBlog={createBlog} />
          </Togglable>

          <Blogs
            blogs={blogs}
            likeBlog={likeBlog}
            deleteBlog={deleteBlog}
            user={user}
          />

          <Routes>
            <Route path="/" element={<Users />} />
            <Route path="/users" element={<Users />} />
          </Routes>
        </div>
      ) : (
        <LoginForm
          handleLogin={handleLogin}
          username={username}
          setUsername={setUsername}
          password={password}
          setPassword={setPassword}
        />
      )}
    </div>
  )
}

export default App
