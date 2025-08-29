# Xbattery Clone - Energy Storage Website

This is a [Next.js](https://nextjs.org) project that clones the Xbattery energy storage company website with **Contentful CMS integration** for dynamic content management.

## Features

- 🏠 **Modern Homepage** with interactive battery capacity builder
- 📝 **Dynamic Blog System** powered by Contentful CMS
- 🎨 **Beautiful Animations** and smooth user experience
- 📱 **Responsive Design** for all devices
- ⚡ **Fast Performance** with Next.js 15 and App Router
- 🔧 **Content Management** through Contentful dashboard

## Getting Started

### Prerequisites

- Node.js 18+ 
- Contentful account (free tier available)

### Quick Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up Contentful integration:**
   ```bash
   npm run setup-contentful
   ```
   Follow the prompts to add your Contentful credentials.

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Visit [http://localhost:3000](http://localhost:3000) to see the result.

## Contentful Integration

This project uses [Contentful](https://www.contentful.com/) as a headless CMS for managing blog content. 

### Setup Contentful

1. **Create Contentful Account:** Visit [contentful.com/sign-up](https://www.contentful.com/sign-up/)
2. **Follow Setup Guide:** See [CONTENTFUL_SETUP.md](./CONTENTFUL_SETUP.md) for detailed instructions
3. **Add Blog Content:** Create and publish blog posts in Contentful
4. **View on Website:** Your content will automatically appear on the website

### Content Types

- **Blog Posts:** Title, slug, excerpt, content, featured image, publish date, tags, author
- **Products:** Coming soon
- **Whitepapers:** Coming soon

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Homepage
│   ├── blog/              # Blog pages
│   │   ├── page.tsx       # Blog listing
│   │   └── [slug]/        # Individual blog posts
│   └── ...
├── components/            # Reusable components
│   └── BlogCard.tsx       # Blog post card component
├── lib/                   # Utility libraries
│   └── contentful.ts      # Contentful API integration
└── ...
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run setup-contentful` - Interactive Contentful setup

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs)
- [Contentful Documentation](https://www.contentful.com/developers/)
- [React Documentation](https://react.dev/)

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
