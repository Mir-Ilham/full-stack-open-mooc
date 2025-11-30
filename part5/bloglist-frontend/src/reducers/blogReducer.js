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
    }
  }
})

const { newBlog, setBlogs } = blogSlice.actions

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

export default blogSlice.reducer

export { setBlogs }