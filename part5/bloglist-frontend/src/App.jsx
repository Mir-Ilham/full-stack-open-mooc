import { useState, useEffect, useRef } from 'react'
import Blog from './components/Blog'
import Togglable from './components/Togglable'
import LoginForm from './components/LoginForm'
import CreateBlogForm from './components/CreateBlogForm'
import blogService from './services/blogs'
import loginService from './services/login'
import { useSelector, useDispatch } from 'react-redux'
import { setNotification } from './reducers/notificationReducer'

const App = () => {
  const dispatch = useDispatch()

  const [blogs, setBlogs] = useState([])
  const [ notificationType, setNotificationType ] = useState('success')
  const notification = useSelector(({ notification }) => notification)

  // States relating to login
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)

  useEffect(() => {
    blogService.getAll().then((blogs) => {
      blogs.sort((a, b) => b.likes - a.likes)
      setBlogs(blogs)
    })
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedUser')
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
      blogService.setToken(user.token)
    }
  }, [])

  const blogFormRef = useRef()

  const handleLogin = async (event) => {
    event.preventDefault()

    try {
      const user = await loginService.login({ username, password })

      window.localStorage.setItem('loggedUser', JSON.stringify(user))
      blogService.setToken(user.token)
      setUser(user)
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
    window.localStorage.removeItem('loggedUser')
    setUser(null)

    setNotificationType('success')
    dispatch(setNotification('Logout successful', 5))
  }

  const createBlog = async (title, author, url) => {
    if (!author || !title || !url) {
      setNotificationType('error')
      dispatch(setNotification('Complete all blog entries', 5))
      return
    }

    try {
      blogFormRef.current.toggleVisibility()

      const blog = await blogService.create({ title, author, url })
      setBlogs(blogs.concat(blog))

      setNotificationType('success')
      dispatch(setNotification('New blog added', 5))
    } catch (exception) {
      setNotificationType('error')
      dispatch(setNotification(`Error: ${exception.message}`, 5))
    }
  }

  const likeBlog = async (id, likes) => {
    try {
      await blogService.likeBlog(id, likes)
      const updatedBlogs = blogs.map((blog) =>
        blog.id === id ? { ...blog, likes: blog.likes + 1 } : blog
      )
      sortBlog(updatedBlogs)
    } catch (exception) {
      setNotificationType('error')
      dispatch(setNotification(`Error: ${exception.message}`, 5))
    }
  }

  const sortBlog = (newBlogs) => {
    newBlogs.sort((a, b) => b.likes - a.likes)
    setBlogs(newBlogs)
  }

  const deleteBlog = async (id) => {
    try {
      const deletedBlog = await blogService.deleteBlog(id)
      setBlogs(blogs.filter((blog) => blog.id !== deletedBlog.id))

      setNotificationType('success')
      dispatch(setNotification('Blog deleted', 5))
    } catch (exception) {
      setNotificationType('error')
      dispatch(setNotification(`Error: ${exception.message}`, 5))
    }
  }

  return (
    <div>
      {notification && <div className={notificationType}>{notification}</div>}

      {user ? (
        <>
          <h2>Blogs</h2>

          <div>
            {user.username} is logged in{' '}
            <button onClick={() => handleLogout()}>Logout</button>
          </div>

          <Togglable buttonLabel="Create new blog" ref={blogFormRef}>
            <CreateBlogForm createBlog={createBlog} />
          </Togglable>

          {blogs.map((blog) => (
            <Blog
              key={blog.id}
              blog={blog}
              currentUser={user.username}
              likeBlog={likeBlog}
              deleteBlog={deleteBlog}
            />
          ))}
        </>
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
