import { useEffect, useRef } from 'react'

import Togglable from './components/Togglable'
import LoginForm from './components/LoginForm'
import CreateBlogForm from './components/CreateBlogForm'
import Users from './components/Users'
import Blogs from './components/Blogs'
import User from './components/User'
import Blog from './components/Blog'

import { useSelector, useDispatch } from 'react-redux'
import { setNotification } from './reducers/notificationReducer'
import { addBlog } from './reducers/blogReducer'
import { logoutHelper, loginCheck } from './reducers/userReducer'
import { initializeUsers } from './reducers/allUsersReducer'
import { initializeBlogs } from './reducers/blogReducer'

import { Routes, Route, Link, useMatch } from 'react-router-dom'

const App = () => {
  const dispatch = useDispatch()

  const user = useSelector(({ user }) => user)
  const notification = useSelector(({ notification }) => notification)
  const notificationType = useSelector(
    ({ notificationType }) => notificationType
  )

  const users = useSelector(({ users }) => users)
  const matchForUser = useMatch('/users/:id')
  const userForView = matchForUser
    ? users.find((user) => user.id.toString() === matchForUser.params.id)
    : null

  const blogs = useSelector(({ blogs }) => blogs)
  const matchForBlog = useMatch('/blogs/:id')
  const blogForView = matchForBlog
    ? blogs.find((blog) => blog.id.toString() === matchForBlog.params.id)
    : null

  useEffect(() => {
    dispatch(loginCheck())
  }, [dispatch])

  useEffect(() => {
    dispatch(initializeUsers())
  }, [dispatch])

  useEffect(() => {
    dispatch(initializeBlogs())
  }, [dispatch])

  const blogFormRef = useRef()

  const handleLogout = () => {
    dispatch(logoutHelper())

    dispatch(setNotification('Logout successful', 'success', 5))
  }

  const createBlog = (title, author, url) => {
    if (!author || !title || !url) {
      dispatch(setNotification('Complete all blog entries', 'error', 5))
      return
    }

    try {
      blogFormRef.current.toggleVisibility()

      dispatch(addBlog({ title, author, url }))

      dispatch(setNotification('New blog added', 'success', 5))
    } catch (exception) {
      dispatch(setNotification(`Error: ${exception.message}`, 'error', 5))
    }
  }

  return (
    <div>
      <h1>Blogs App</h1>

      {notification && <div className={notificationType}>{notification}</div>}

      <div>
        <Link to="/">Home</Link>
        <Link to="/users">Users</Link>
        <Link to="/blogs">Blogs</Link>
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

          <Routes>
            <Route path="/users/:id" element={<User user={userForView} />} />
            <Route path="/users" element={<Users users={users} />} />
            <Route path="/blogs/:id" element={<Blog blog={blogForView} />} />
            <Route path="/blogs" element={<Blogs blogs={blogs} />} />
            <Route path="/" element={<Users />} />
          </Routes>
        </div>
      ) : (
        <LoginForm />
      )}
    </div>
  )
}

export default App
