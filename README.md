# Payload Blog

A blog application built with Payload CMS, featuring an admin interface for creating and managing blog posts and a simple frontend for displaying them.

## Features

- **Admin Interface**: Full-featured admin panel for creating and managing blog posts
- **Blog Posts**: Rich text content with featured images, tags, and SEO metadata
- **Media Management**: Upload and manage images with automatic resizing
- **User Management**: Admin and editor roles
- **API Endpoints**: RESTful API for accessing blog data
- **Frontend**: Simple, responsive frontend for displaying blog posts

## Setup Instructions

### Prerequisites

- Node.js (version 18.20.2 or higher)
- PostgreSQL (local installation or cloud service like Supabase, Railway, etc.)

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   - Copy `.env` and update the values:
     - `DATABASE_URI`: Your PostgreSQL connection string (e.g., `postgresql://username:password@localhost:5432/database_name`)
     - `PAYLOAD_SECRET`: A secure secret key for Payload CMS
     - `PORT`: Port number (default: 3000)

3. Create PostgreSQL database:
   ```sql
   CREATE DATABASE payload_blog;
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to:
   - Blog frontend: http://localhost:3000
   - Admin panel: http://localhost:3000/admin

### First Time Setup

1. When you first access the admin panel, you'll be prompted to create an admin user
2. After creating your admin account, you can start creating blog posts
3. Create some media uploads for featured images
4. Write your first blog post and set it to "Published" status

## Project Structure

```
src/
├── collections/          # Payload CMS collections
│   ├── Posts.ts         # Blog posts schema
│   ├── Media.ts         # Media/images schema
│   └── Users.ts         # User management schema
├── routes/              # Express API routes
│   └── blog.ts          # Blog API endpoints
├── public/              # Static frontend files
│   ├── index.html       # Blog homepage
│   └── post.html        # Individual post view
├── payload.config.ts    # Payload CMS configuration
└── server.ts            # Express server setup
```

## API Endpoints

- `GET /api/blog` - Get all published blog posts
- `GET /api/blog/:slug` - Get a specific blog post by slug
- `GET /admin` - Access the Payload CMS admin panel

## Development

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run serve` - Start production server

## Collections

### Posts
- Title, slug, author, content (rich text)
- Featured image, excerpt, tags
- Publication date and status (draft/published)
- SEO metadata (meta title, description)

### Media
- Image uploads with automatic resizing
- Multiple size variants (thumbnail, card, tablet)
- Alt text for accessibility

### Users
- Authentication system
- Admin and editor roles
- First name, last name, email

## Customization

You can customize the blog by:
- Modifying collection schemas in `src/collections/`
- Adding new API routes in `src/routes/`
- Updating the frontend templates in `src/public/`
- Extending the Payload configuration in `src/payload.config.ts`