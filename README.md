# SKAYL — Landing Page v3

## Setup

```bash
npm install
npm run dev
```

Add your Resend key to `.env.local`:
```
RESEND_API_KEY=re_your_key_here
```

## Logo files needed (add to /public/logo/)
- `Light_Theme.png` — the S mark (used in navbar + hero)
- `wordmark_lt.png` — the SKAYL wordmark (used in footer)

## Work assets already included
- `/public/work/autovive/brand-alchemy.png`
- `/public/work/shajara/brand-alchemy.png`

## Adding more project assets

### For AutoVive / Shajara
Crop individual assets from the brand alchemy sheets and drop them into:
- `/public/work/autovive/` (logo.png, post-1.png, post-2.png, etc.)
- `/public/work/shajara/` (logo.png, packaging.png, photo-1.png, etc.)

Then add them to `lib/projects.ts` inside the `assets` array:
```ts
assets: [
  { type: "image", src: "/work/autovive/logo.png", caption: "Primary Logo", span: "half" },
  { type: "image", src: "/work/autovive/post-1.png", caption: "Social Post", span: "half" },
  { type: "image", src: "/work/autovive/brand-alchemy.png", caption: "Brand Overview", span: "full" },
]
```

### For Framed Splendor (website showcase)
1. Take a full-page screenshot of framedsplendor.co.uk
2. Save as `/public/work/framed-splendor/screenshot.png`
3. The case study will auto-show it with a scroll animation inside a browser chrome frame

The live iframe embed is also there as fallback — it will try to load the actual site.

### For LessonFlow
Same as Framed Splendor — add a screenshot to `/public/work/lessonflow/screenshot.png`
and update `lib/projects.ts` with `websiteScreenshot: "/work/lessonflow/screenshot.png"`

## Deploying to Vercel
1. Push to GitHub
2. Import in Vercel dashboard  
3. Add `RESEND_API_KEY` in Environment Variables
4. Deploy
