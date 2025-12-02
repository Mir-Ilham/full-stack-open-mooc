import { useState, useEffect, useRef, useContext } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import Blog from './components/Blog'
import Togglable from './components/Togglable'
import LoginForm from './components/LoginForm'
import CreateBlogForm from './components/CreateBlogForm'
import loginService from './services/login'
import NotificationContext from './NotificationContext'
import UserContext from './UserContext'
import {
  getBlogs,
  createBlog as createBlogHelper,
  likeBlog as likeBlogHelper,
  deleteBlog as deleteBlogHelper,
  setToken
} from './services/blogs'

const App = () => {
  const queryClient = useQueryClient()

  const { notification, notificationDispatch } = useContext(NotificationContext)
  const [notificationType, setNotificationType] = useState('success')

  // States relating to login
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const { user, userDispatch } = useContext(UserContext)

  const blogFormRef = useRef()

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedUser')
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      userDispatch({ type: 'SET', payload: user })
      setToken(user.token)
    }
  }, [userDispatch])

  const result = useQuery({
    queryKey: ['blogs'],
    queryFn: getBlogs
  })

  const newBlogMutation = useMutation({
    mutationFn: createBlogHelper,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
    }
  })

  const likeBlogMutation = useMutation({
    mutationFn: likeBlogHelper,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
    }
  })

  const deleteBlogMutation = useMutation({
    mutationFn: deleteBlogHelper,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
    }
  })

  if (result.isLoading) {
    return <div>loading data...</div>
  }

  const blogs = result.data.sort((a, b) => b.likes - a.likes)

  const handleLogin = async (event) => {
    event.preventDefault()

    try {
      const user = await loginService.login({ username, password })

      window.localStorage.setItem('loggedUser', JSON.stringify(user))
      setToken(user.token)
      userDispatch({ type: 'SET', payload: user })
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
    userDispatch({ type: 'RESET' })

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

      newBlogMutation.mutate({ title, author, url })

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
      likeBlogMutation.mutate({ id, likes })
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

  const deleteBlog = async (id) => {
    try {
      deleteBlogMutation.mutate(id)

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
