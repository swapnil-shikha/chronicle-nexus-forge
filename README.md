# Storybook Atlas

Technical Requirements

This website should be completely static.

Do NOT use:

Authentication

Login page

Signup

Admin dashboard

Database

PostgreSQL

MongoDB

MySQL

Firebase

Supabase

FastAPI

Express.js

Node.js backend

JWT

APIs for content management

Everything should be stored as local files inside the project.

Technology Stack

Frontend:

Next.js 15

React

TypeScript

Tailwind CSS

Framer Motion

MDX for blogs

Markdown for notes

JSON files for structured content

Deployment:

Vercel

No backend required.

Content Structure

All website content should come from local files.

Use folders like:

/content/blogs/

/content/projects/

/content/books/

/content/notes/

/content/achievements/

/content/certificates/

/content/gallery/

/content/timeline/

Each blog should be an MDX file.

Each project should be stored as a Markdown or JSON file.

Books should be stored in JSON.

Certificates should be JSON.

Timeline should be JSON.

Gallery should automatically load images from the assets folder.

Editing Content

I should be able to update everything by simply editing files.

Examples:

Add a new blog by creating a new MDX file.

Add a project by creating one JSON or Markdown file.

Add a book by updating books.json.

Add certificates by updating certificates.json.

Add timeline events by updating timeline.json.

Add images by placing them in the assets folder.

No CMS.

No login.

No dashboard.

No database.

Everything should work automatically after deployment.

Search

Implement client-side search.

Search should index:

Blogs

Projects

Books

Notes

Achievements

Use a lightweight search library (such as Fuse.js) with local JSON/MDX content.

Blog System

Blogs should support:

MDX

Syntax Highlighting

Images

Videos

Tables

Callouts

Reading Time

Tags

Categories

Table of Contents

Related Posts

No backend required.

Projects

Each project page should support:

Hero image

Description

Features

Tech Stack

Screenshots

Architecture diagrams

Embedded YouTube demo videos

GitHub repository link

Live website link

Lessons learned

Challenges faced

Future improvements

Store all project data locally.

Books

Create a digital library where each book includes:

Cover image

Author

Rating

Status

Reading dates

Summary

Key takeaways

Favorite quotes

Personal notes

Store the data in local JSON files.

Gallery

Automatically display images from local folders with:

Masonry layout

Lightbox preview

Lazy loading

Performance

The website should be fully static and optimized for speed.

Target:

Lighthouse Performance: 95+

SEO: 100

Accessibility: 100

Best Practices: 100

Use Static Site Generation wherever possible.

Code Quality

The project should be modular, reusable, clean, and easy to maintain.

Use reusable React components.

Use dynamic routing for:

Blog posts

Projects

Books

Notes

The codebase should be production-ready and organized so I can continue adding content for years without needing a backend or database.make it look like a premium storytelling experience

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/43cce749-361b-4989-98df-68fa18cbf63a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
