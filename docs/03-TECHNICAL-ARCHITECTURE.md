# Portfolio Technical Architecture

## 1. Application

Next.js App Router + TypeScript.

Prefer Server Components by default. Use Client Components only for:
- Interactive filters
- Motion
- Live previews
- Video controls
- Architecture interactions
- Client-side form state

## 2. Suggested Structure

```text
src/
  app/
    page.tsx
    projects/
      page.tsx
      [slug]/
        page.tsx
    about/
      page.tsx
    security/
      page.tsx
    notes/
      page.tsx
      [slug]/
        page.tsx
    contact/
      page.tsx
    sitemap.ts
    robots.ts
    layout.tsx

  components/
    layout/
    navigation/
    projects/
    preview/
    case-study/
    security/
    notes/
    contact/
    ui/

  content/
    projects/
      musb-research.mdx
      musb-diagnostics.mdx
      ...
    notes/
    experience.ts
    skills.ts
    site.ts

  lib/
    projects.ts
    mdx.ts
    preview.ts
    validation.ts
    seo.ts

  styles/
    globals.css

public/
  images/
  videos/
  diagrams/
  resume/
```

## 3. Content Model

Project:
```ts
type Project = {
  slug: string
  title: string
  summary: string
  category: string[]
  status: "live" | "building" | "testing" | "archived"
  role: string
  year: string
  stack: string[]
  featured?: boolean
  liveUrl?: string
  repoUrl?: string
  cover: string
  preview?: PreviewConfig
}
```

Preview:
```ts
type PreviewConfig =
  | { type: "iframe"; url: string }
  | { type: "video"; src: string; poster: string }
  | { type: "simulation"; route: string }
  | { type: "architecture"; diagram: string }
```

## 4. Project Preview Architecture

### Public live application
Use an iframe only when:
- The project allows framing.
- Authentication is not required.
- No private data is exposed.
- CSP/X-Frame-Options permit embedding.

Provide:
- fixed preview viewport
- loading state
- error fallback
- fullscreen action
- open-live action

### Private/internal application
Never expose production URLs or credentials.

Create:
`/projects/[slug]/preview`

This route can contain a sanitized demo simulation using mock data.

### Video
Use `<video>` with:
- poster
- lazy loading
- controls
- muted autoplay only when appropriate

### Architecture
Render safe diagrams from static data.
Do not expose:
- secrets
- private IPs
- credentials
- production tokens
- sensitive customer/participant data

## 5. Current Work Data

Store current work separately:
```ts
type CurrentProject = {
  title: string
  status: string
  lastUpdated: string
  summary: string
  nextMilestone: string
  progress?: number
}
```

This makes updates fast.

## 6. Case Studies

Each case study should follow:
1. Context
2. Problem
3. Role
4. Constraints
5. Architecture
6. Implementation
7. Security
8. Challenges
9. Decisions
10. Result
11. What changed
12. Links

## 7. Security Boundaries

Do not put secrets in:
- `NEXT_PUBLIC_*`
- MDX
- project config
- screenshots
- diagrams

Use sanitized screenshots and mock data for private systems.

## 8. Analytics

Only add analytics if useful. Prefer privacy-conscious analytics.

Track:
- project page views
- preview opens
- contact submissions
- resume downloads

Do not collect unnecessary personal data.

## 9. Deployment

Vercel:
- Production: main branch
- Preview: pull requests
- Environment variables in Vercel
- Build checks before production

## 10. Testing

Minimum:
- TypeScript
- ESLint
- Unit tests for important utilities
- Playwright smoke tests for:
  - home
  - projects
  - case study
  - preview
  - contact
- Mobile viewport smoke test
- Keyboard navigation test
