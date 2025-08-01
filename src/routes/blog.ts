import express from 'express'
import payload from 'payload'

const router = express.Router()

// Get all published posts
router.get('/', async (req, res) => {
  try {
    const posts = await payload.find({
      collection: 'posts',
      where: {
        status: {
          equals: 'published',
        },
      },
      sort: '-publishedDate',
      limit: req.query.limit ? parseInt(req.query.limit as string) : 10,
      page: req.query.page ? parseInt(req.query.page as string) : 1,
    })

    res.json(posts)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch posts' })
  }
})

// Get a single post by slug
router.get('/:slug', async (req, res) => {
  try {
    const posts = await payload.find({
      collection: 'posts',
      where: {
        and: [
          {
            slug: {
              equals: req.params.slug,
            },
          },
          {
            status: {
              equals: 'published',
            },
          },
        ],
      },
    })

    if (posts.docs.length === 0) {
      return res.status(404).json({ error: 'Post not found' })
    }

    res.json(posts.docs[0])
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch post' })
  }
})

export default router