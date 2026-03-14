# OpenAgent Landing Page

A premium SaaS landing page for OpenAgent - AI workforce solutions for professional services firms.

## Features

- **Dark, premium design** with zinc + purple accents
- **Responsive layout** optimized for all devices
- **Animated sections** using Framer Motion
- **Waitlist API** with Supabase integration
- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **shadcn/ui** components

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## Deployment

### Static Export (Recommended)

```bash
npm run build
```

This generates a static site in the `dist/` directory, ready for deployment to:
- Vercel
- Netlify
- Cloudflare Pages
- AWS S3 + CloudFront
- Any static hosting

### Environment Variables

For Supabase waitlist storage, create a `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_KEY=your_service_key
```

Without Supabase credentials, the API falls back to logging emails locally.

### Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Create a table called `waitlist`:
   ```sql
   create table waitlist (
     id uuid default gen_random_uuid() primary key,
     email text not null unique,
     created_at timestamp with time zone default now()
   );
   ```
3. Copy your project URL and service role key to `.env.local`

## Project Structure

```
agentic-landing/
├── app/
│   ├── api/waitlist/     # Waitlist API endpoint
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Landing page
├── components/ui/        # shadcn/ui components
├── lib/                  # Utility functions
├── public/               # Static assets
├── dist/                 # Build output
└── hype-video.mp4        # Promotional video
```

## Sections

1. **Hero** - Bold headline with animated gradient background
2. **Problem** - Visualize the workload crisis
3. **Solution** - Three AI agent types showcased
4. **How It Works** - 3-step process (Audit → Build → Deploy)
5. **Social Proof** - Testimonials and logos
6. **Waitlist** - Email capture form
7. **Footer** - Links and social

## Customization

### Colors
Edit `app/globals.css` to change the color scheme. The default uses:
- Background: `#09090b` (zinc-950)
- Primary: `#a855f7` (purple-500)
- Accents: Various purple/violet shades

### Content
Edit `app/page.tsx` to modify:
- Headlines and copy
- Feature descriptions
- Testimonials
- Company logos

## Hype Video

A 60-second promotional video is included at `hype-video.mp4`. It features:
- Glitch text effects
- Fast cuts and transitions
- Electronic music
- Cyberpunk aesthetics

## License

MIT
