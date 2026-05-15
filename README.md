# Digital Experts

![App Preview](https://imgix.cosmicjs.com/656b07c0-508d-11f1-88b2-f195e11966f2-autopilot-photo-1507003211169-0a1dd7228f2d-1778870364721.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, professional services company website built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 🎨 Modern, responsive design with Tailwind CSS
- 💼 Dynamic services showcase
- 👥 Team member profiles
- 📊 Case studies with results
- 💬 Client testimonials with ratings
- 🚀 Built on Next.js 16 App Router
- 📱 Mobile-first responsive design
- ⚡ Server-side rendering for optimal performance

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a0767d88eb083659e767907&clone_repository=6a07693b8eb083659e767941)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a professional services company with services offered, team members (including photos and bios), case studies, and client testimonials.
>
> User instructions: A company website with services, team members, case studies, and testimonials"

### Code Generation Prompt

> Build a Next.js application for a company website called "Digital Experts". The content is managed in Cosmic CMS with the following object types: services, team-members, case-studies, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A company website with services, team members, case studies, and testimonials

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Cosmic CMS** - Headless CMS for content management
- **@cosmicjs/sdk** - Official Cosmic SDK

## Getting Started

### Prerequisites

- Bun (or Node.js 18+)
- A Cosmic account with bucket configured

### Installation

1. Clone this repository
2. Install dependencies:
   ```bash
   bun install
   ```
3. Set up environment variables (see `.env.example`)
4. Run the development server:
   ```bash
   bun run dev
   ```

## Cosmic SDK Examples

```typescript
// Fetch all services
const response = await cosmic.objects
  .find({ type: 'services' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single case study with related service
const caseStudy = await cosmic.objects
  .findOne({ type: 'case-studies', slug: 'my-case-study' })
  .depth(1)
```

## Cosmic CMS Integration

This application integrates with Cosmic CMS to manage all content. The content types are:
- **Services** - Company services with descriptions and pricing
- **Team Members** - Team profiles with photos and bios
- **Case Studies** - Project showcases with results
- **Testimonials** - Client reviews with ratings

Read more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

Deploy to Vercel, Netlify, or any Node.js hosting platform. Set the environment variables in your hosting platform's dashboard.

<!-- README_END -->