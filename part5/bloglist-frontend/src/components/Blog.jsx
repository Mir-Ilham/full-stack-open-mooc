import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { likeBlogHelper, deleteBlogHelper } from '../reducers/blogReducer'
import { setNotification } from '../reducers/notificationReducer'

const Blog = ({ blog }) => {
  const dispatch = useDispatch()

  const [visible, setVisible] = useState(false)

  const hideWhenVisible = { display: visible ? 'none' : '' }
  const showWhenVisible = { display: visible ? '' : 'none' }

  const toggleVisibility = () => {
    setVisible(!visible)
  }

  const currentUser = useSelector(({ user }) => user)

  const likeBlog = (id, likes) => {
    try {
      dispatch(likeBlogHelper(id, likes))
    } catch (exception) {
      dispatch(setNotification(`Error: ${exception.message}`, 'error', 5))
    }
  }

  const deleteBlog = (id) => {
    try {
      dispatch(deleteBlogHelper(id))

      dispatch(setNotification('Blog deleted', 'success', 5))
    } catch (exception) {
      dispatch(setNotification(`Error: ${exception.message}`, 'error', 5))
    }
  }

  const handleLikeBlog = async () => {
    likeBlog(blog.id, blog.likes + 1)
  }

  const handleDeleteBlog = () => {
    if (window.confirm('Do you want to delete this blog?')) {
      deleteBlog(blog.id)
    }
  }

  return (
    <div className="blog-style">
      <div style={hideWhenVisible}>
        <p>
          {blog.title} {blog.author}
          <button onClick={toggleVisibility}>view</button>
        </p>
      </div>
      <div style={showWhenVisible}>
        <p>
          {blog.title} - {blog.author}
          <button onClick={toggleVisibility}>hide</button>
        </p>

        <p>{blog.url}</p>

        <p>
          likes {blog.likes}
          <button onClick={handleLikeBlog}>like</button>
        </p>

        {blog.user && <p>{blog.user.username}</p>}

        {blog.user && currentUser.username === blog.user.username && (
          <button onClick={handleDeleteBlog}>remove</button>
        )}
      </div>
    </div>
  )
}

export default Blog
