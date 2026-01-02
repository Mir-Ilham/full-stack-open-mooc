import { useSelector, useDispatch } from 'react-redux'
import { likeBlogHelper, deleteBlogHelper } from '../reducers/blogReducer'
import { setNotification } from '../reducers/notificationReducer'

const Blog = ({ blog }) => {
  const dispatch = useDispatch()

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

  if (!blog) return <div>Loading...</div>

  return (
    <div>
      <h2>
        {blog.title} - {blog.author}
      </h2>
      <p>
        <a href="#">{blog.url}</a>
      </p>
      <p>
        {blog.likes} likes
        <button onClick={handleLikeBlog}>like</button>
      </p>
      {blog.user && <p>added by {blog.user.username}</p>}

      <h3>comments</h3>
      <ul>
        {blog.comments.map((comment) => (
          <li key={comment.id}>{comment.content}</li>
        ))}
      </ul>

      {blog.user && currentUser.username === blog.user.username && (
        <button onClick={handleDeleteBlog}>remove</button>
      )}
    </div>
  )
}

export default Blog
