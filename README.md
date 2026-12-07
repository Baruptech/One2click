# One2click

**Authorized Online Video Downloader** — Progressive Web Application

A modern, secure, black-and-gold themed video downloader built with Next.js 15, React 19, TypeScript and Tailwind CSS.

> **Important**: One2click only supports **direct video file URLs** (`.mp4`, `.webm`, `.mov`, etc.).  
> It does **not** scrape or extract videos from YouTube, Vimeo, TikTok or any other platform.  
> Only download content you own or have explicit permission to save.

---

## Features

- Clean, premium black & gold UI
- Direct HTTPS video URL validation
- Server-side URL validation + basic SSRF protection
- Rate limiting
- Video metadata preview (title, size, type)
- Browser-native download
- Full Progressive Web App (installable on Android & iOS)
- Responsive design (mobile → desktop)
- Production-ready security headers

---

## Tech Stack

| Technology     | Purpose                    |
|----------------|----------------------------|
| Next.js 15     | App framework (App Router) |
| React 19       | UI library                 |
| TypeScript     | Type safety                |
| Tailwind CSS 3 | Styling                    |
| Vercel         | Recommended hosting        |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```

git add .
git commit -m "Fix Vercel build configuration"
git push origin main


one2click/
├── app/
│   ├── api/
│   │   ├── health/route.ts
│   │   ├── validate/route.ts
│   │   ├── video/info/route.ts
│   │   └── download/route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Downloader.tsx
│   ├── VideoPreview.tsx
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── PwaRegister.tsx
├── lib/
│   ├── constants.ts
│   ├── url-validator.ts
│   ├── security.ts
│   └── supported-sources.ts
├── public/
│   ├── icons/
│   ├── manifest.webmanifest
│   └── sw.js
├── package.json
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## API Endpoints

| Endpoint          | Method | Description                          |
|-------------------|--------|--------------------------------------|
| `/api/health`     | GET    | Health check                         |
| `/api/validate`   | POST   | Validate a video URL                 |
| `/api/video/info` | POST   | Retrieve metadata for a valid URL    |
| `/api/download`   | POST   | Prepare authorized download URL      |

---

## Security Notes

- Only HTTPS URLs accepted
- Private / localhost addresses blocked
- Only known video file extensions allowed
- Rate limiting applied
- No unrestricted proxying of video content
- No platform scraping or DRM bypass

---

## Deployment (Vercel)

1. Push the repository to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Deploy (zero configuration needed)
4. Test PWA installation on mobile devices

---

## License

Private project – All rights reserved.
