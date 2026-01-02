const jwt = require('jsonwebtoken')
const blogsRouter = require('express').Router()
const Blog = require('../models/blog')
const Comment = require('../models/comment')
const { userExtractor } = require('../utils/middleware')

blogsRouter.get('/', async (request, response) => {
  const blogs = await Blog.find({})
    .populate('user', {
      username: 1,
      name: 1,
      id: 1
    })
    .populate('comments', {
      content: 1,
      id: 1
    })
  response.json(blogs)
})

blogsRouter.post('/', userExtractor, async (request, response) => {
  const blog = new Blog(request.body)
  const user = request.user

  if (!user) {
    return response.status(400).json({ error: 'userId missing or not valid' })
  }

  if (!blog.likes) blog.likes = 0

  blog.user = user._id

  if (!blog.title || !blog.url) return response.status(400).end()

  const savedBlog = await blog.save()
  user.blogs = user.blogs.concat(savedBlog._id)

  await user.save()
  await savedBlog.populate('user', { id: 1, username: 1, name: 1 })

  response.status(201).json(savedBlog)
})

blogsRouter.post('/:id/comments', userExtractor, async (request, response) => {
  const comment = new Comment(request.body)
  const user = request.user
  const blog = await Blog.findById(request.params.id)

  if (!user) {
    return response.status(400).json({ error: 'userId missing or not valid' })
  }

  if (!blog) {
    return response.status(400).json({ error: 'blogId missing or not valid' })
  }

  if (!comment.content) return response.status(400).end()

  comment.blog = blog._id
  const savedComment = await comment.save()
  blog.comments = blog.comments.concat(savedComment._id)

  await blog.save()
  await savedComment.populate('blog', { id: 1, title: 1 })

  response.status(201).json(savedComment)
})

blogsRouter.put('/:id', userExtractor, async (request, response) => {
  const likes = request.body.likes

  const user = request.user
  if (!user) {
    return response.status(400).json({ error: 'userId missing or not valid' })
  }

  const blog = await Blog.findById(request.params.id)
  if (!blog || !blog.user || user._id.toString() !== blog.user.toString()) {
    return response.status(401).json({ error: 'Invalid update request' })
  }

  blog.likes = likes

  const updatedBlog = await blog.save()
  return response.json(updatedBlog)
})

blogsRouter.delete('/:id', userExtractor, async (request, response) => {
  const user = request.user
  if (!user) {
    return response.status(400).json({ error: 'userId missing or not valid' })
  }

  const blog = await Blog.findById(request.params.id)
  if (!blog || !blog.user || user._id.toString() !== blog.user.toString()) {
    return response.status(401).json({ error: 'Invalid deletion request' })
  }

  await blog.deleteOne()
  return response.json(blog)
})

module.exports = blogsRouter
