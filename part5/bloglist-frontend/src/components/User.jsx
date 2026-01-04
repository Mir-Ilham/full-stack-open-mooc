import { Link } from 'react-router-dom'
import ListGroup from 'react-bootstrap/ListGroup'

const User = ({ user }) => {
  if (!user) return <div>Loading...</div>

  return (
    <div className="mt-3">
      <h2>{user.name}</h2>

      <h5>Added blogs</h5>

      <ListGroup>
        {user.blogs.map((blog) => (
          <ListGroup.Item key={blog.id}>
            <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  )
}

export default User
