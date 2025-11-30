import { createSlice } from '@reduxjs/toolkit'
import blogService from '../services/blogs'

const blogSlice = createSlice({
  name: 'blogs',
  initialState: [],
  reducers: {
    newBlog(state, action) {
      state.push(action.payload)
    },
    setBlogs(state, action) {
      const initialBlogs = action.payload
      return initialBlogs.sort((a, b) => b.likes - a.likes)
    },
    likeBlog(state, action) {
      const id = action.payload
      const updatedBlogs = state.map((blog) =>
        blog.id === id ? { ...blog, likes: blog.likes + 1 } : blog
      )
      updatedBlogs.sort((a, b) => b.likes - a.likes)
      return updatedBlogs
    },
    deleteBlog(state, action) {
      const id = action.payload
      return state.filter((blog) => blog.id !== id)
    }
  }
})

const { newBlog, setBlogs, likeBlog, deleteBlog } = blogSlice.actions

export const initializeBlogs = () => {
  return async (dispatch) => {
    const blogs = await blogService.getAll()
    dispatch(setBlogs(blogs))
  }
}

export const addBlog = (content) => {
  return async (dispatch) => {
    const createdBlog = await blogService.create(content)
    dispatch(newBlog(createdBlog))
  }
}

export const likeBlogHelper = (id, likes) => {
  return async (dispatch) => {
    await blogService.likeBlog(id, likes)
    dispatch(likeBlog(id))
  }
}

export const deleteBlogHelper = (id) => {
  return async (dispatch) => {
    await blogService.deleteBlog(id)
    dispatch(deleteBlog(id))
  }
}

export default blogSlice.reducer
