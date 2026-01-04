import { useSelector, useDispatch } from 'react-redux'
import {
  likeBlogHelper,
  deleteBlogHelper,
  commentBlogHelper
} from '../reducers/blogReducer'
import { setNotification } from '../reducers/notificationReducer'
import { useState } from 'react'

import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import Card from 'react-bootstrap/Card'
import ListGroup from 'react-bootstrap/ListGroup'

const Blog = ({ blog }) => {
  const [comment, setComment] = useState('')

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

  const commentBlog = (id, comment) => {
    try {
      dispatch(commentBlogHelper(id, comment))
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

  const handleCommentBlog = (event) => {
    event.preventDefault()
    commentBlog(blog.id, comment)

    setComment('')
  }

  if (!blog) return <div>Loading...</div>

  return (
    <Card className="shadow mx-auto" style={{ maxWidth: 500 }}>
      <Card.Body>
        <Card.Title>
          {blog.title} - {blog.author}
        </Card.Title>

        <Card.Text>
          <a href="#">{blog.url}</a>
        </Card.Text>

        <Card.Text>
          <span>{blog.likes} likes</span>
          <Button
            className="ml-3"
            variant="outline-info"
            onClick={handleLikeBlog}
          >
            like
          </Button>
        </Card.Text>

        {blog.user && <Card.Text>Added by {blog.user.username}</Card.Text>}

        <h5 className="mt-3">comments</h5>
        <ListGroup className="mt-3 mb-3">
          {blog.comments.map((comment) => (
            <ListGroup.Item key={comment.id}>{comment.content}</ListGroup.Item>
          ))}
        </ListGroup>

        <Form onSubmit={handleCommentBlog}>
          <Form.Control
            type="text"
            value={comment}
            onChange={({ target }) => setComment(target.value)}
          />
          <Button className="mt-3" variant="outline-info" type="submit">
            add comment
          </Button>
        </Form>

        {blog.user && currentUser.username === blog.user.username && (
          <Button className="mt-3" variant="danger" onClick={handleDeleteBlog}>
            remove blog
          </Button>
        )}
      </Card.Body>
    </Card>
  )
}

export default Blog
