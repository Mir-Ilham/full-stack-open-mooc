import Blog from './Blog'

const Blogs = ({ blogs, user, likeBlog, deleteBlog }) => {
  return (
    <div>
      <h2>Blogs</h2>
      {blogs.map((blog) => (
        <Blog
          key={blog.id}
          blog={blog}
          currentUser={user.username}
          likeBlog={likeBlog}
          deleteBlog={deleteBlog}
        />
      ))}
    </div>
  )
}

export default Blogs
