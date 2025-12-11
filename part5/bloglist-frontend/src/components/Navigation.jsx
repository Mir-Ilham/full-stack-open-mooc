import { Link } from 'react-router-dom'

const Navigation = () => {
  return (
    <div>
      <button>
        <Link to="/">Home</Link>
      </button>
      <button>
        <Link to="/users">Users</Link>
      </button>
      <button>
        <Link to="/blogs">Blogs</Link>
      </button>
    </div>
  )
}

export default Navigation
