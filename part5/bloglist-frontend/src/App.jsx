import { useState, useEffect, useRef, useContext } from 'react'
import Blog from './components/Blog'
import Togglable from './components/Togglable'
import LoginForm from './components/LoginForm'
import CreateBlogForm from './components/CreateBlogForm'
import blogService from './services/blogs'
import loginService from './services/login'
import NotificationContext from './NotificationContext'

const App = () => {
  const [blogs, setBlogs] = useState([])

  const { notification, notificationDispatch } = useContext(NotificationContext)
  const [notificationType, setNotificationType] = useState('success')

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
      notificationDispatch({ type: 'SET', payload: 'Login successful' })
      setTimeout(() => {
        notificationDispatch({ type: 'RESET' })
      }, 5000)
    } catch {
      setNotificationType('error')
      notificationDispatch({ type: 'SET', payload: 'wrong credentials' })
      setTimeout(() => {
        notificationDispatch({ type: 'RESET' })
      }, 5000)
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedUser')
    setUser(null)

    setNotificationType('success')
    notificationDispatch({ type: 'SET', payload: 'Logout successful' })
    setTimeout(() => {
      notificationDispatch({ type: 'RESET' })
    }, 5000)
  }

  const createBlog = async (title, author, url) => {
    if (!author || !title || !url) {
      setNotificationType('error')
      notificationDispatch({
        type: 'SET',
        payload: 'Complete all blog entries'
      })
      setTimeout(() => {
        notificationDispatch({ type: 'RESET' })
      }, 5000)
      return
    }

    try {
      blogFormRef.current.toggleVisibility()

      const blog = await blogService.create({ title, author, url })
      setBlogs(blogs.concat(blog))

      setNotificationType('success')
      notificationDispatch({ type: 'SET', payload: 'New blog added' })
      setTimeout(() => {
        notificationDispatch({ type: 'RESET' })
      }, 5000)
    } catch (exception) {
      setNotificationType('error')
      notificationDispatch({
        type: 'SET',
        payload: `Error: ${exception.message}`
      })
      setTimeout(() => {
        notificationDispatch({ type: 'RESET' })
      }, 5000)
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
      notificationDispatch({
        type: 'SET',
        payload: `Error: ${exception.message}`
      })
      setTimeout(() => {
        notificationDispatch({ type: 'RESET' })
      }, 5000)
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
      notificationDispatch({ type: 'SET', payload: 'Blog deleted' })
      setTimeout(() => {
        notificationDispatch({ type: 'RESET' })
      }, 5000)
    } catch (exception) {
      setNotificationType('error')
      notificationDispatch({
        type: 'SET',
        payload: `Error: ${exception.message}`
      })
      setTimeout(() => {
        notificationDispatch({ type: 'RESET' })
      }, 5000)
    }
  }

  return (
    <div>
      {notification && <div className={notificationType}>{notification}</div>}
      {user ? (
        <>
          <h2>Blogs</h2>

          <div>
            {user.username} is logged in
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
