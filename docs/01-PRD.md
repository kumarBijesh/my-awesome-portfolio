# Bijesh Kumar Portfolio — Product Requirements Document

## 1. Product
A premium, engineering-first personal portfolio for Bijesh Kumar, positioned as a **Full-Stack Developer with Cybersecurity capability**.

Reference site to preserve and migrate:
https://my-awesome-portfolio-self-seven.vercel.app/

The redesign is a full rebuild in Next.js, while retaining the useful information, projects, experience, skills, links, achievements and other content already present on the current portfolio.

## 2. Product Goal
The portfolio should prove technical ability instead of merely claiming it.

Primary outcomes:
- Immediately communicate Full-Stack Developer positioning.
- Show real shipped/current projects with evidence.
- Make project previews interactive where possible.
- Present cybersecurity as a serious engineering capability, not a decorative “hacker” theme.
- Give recruiters/client/technical visitors a fast path from introduction → work → proof → contact.
- Make the portfolio itself evidence of strong frontend architecture, UX and engineering quality.

## 3. Design Direction

### Visual principle
**Editorial engineering studio**, not “AI portfolio”.

Avoid:
- Excessive neon gradients.
- Glowing cards everywhere.
- Generic glassmorphism.
- Giant 3D objects with no purpose.
- Floating blobs/particles as decoration.
- “AI generated” futuristic copy.
- Hacker clichés as the primary visual language.

Use:
- Strong typography.
- Large editorial whitespace.
- Grid-based layouts.
- Restrained borders.
- Real screenshots and product UI.
- Monochrome/neutral base with one controlled accent.
- Subtle motion.
- Real interface details: status, stack, architecture, deployment, security notes.
- Intentional asymmetry in selected sections.

## 4. Target Audience
1. Engineering recruiters.
2. Startup founders and technical clients.
3. Senior developers/technical collaborators.
4. Security-minded engineering teams.

## 5. Core Information Architecture

### Home
1. Header
2. Hero
3. Current status / availability
4. Selected work
5. Currently building
6. Engineering capabilities
7. Full-stack system view
8. Cybersecurity section
9. Experience / timeline
10. Proof / metrics / certifications
11. Short technical notes
12. Contact
13. Footer

### Projects
Filterable project archive:
- All
- Full Stack
- Web Apps
- Research / Healthcare
- Integrations
- Security
- Experiments

### Project Detail
Every major project gets a case-study page:
- Overview
- Problem
- Role
- Architecture
- Frontend
- Backend
- Database
- APIs/integrations
- Authentication/authorization
- Security
- Screenshots
- Interactive preview
- Challenges
- Decisions/trade-offs
- Result
- Tech stack
- Links

### About
- Short biography
- Engineering philosophy
- Skills
- Experience
- Education/certifications if present
- Working style
- Contact

### Security
A dedicated security capability page:
- Secure application development
- Authentication and authorization
- API security
- Data protection
- Secrets/configuration
- Threat modeling
- OWASP awareness
- Security testing
- Responsible disclosure / lab work if applicable

Only claim skills supported by actual experience.

### Notes
Technical writing / build logs / lessons learned.
Use MDX.

## 6. Hero Requirements

Recommended headline:
**Full-stack systems, built with security in mind.**

Supporting copy should be factual and personal, not marketing-heavy.

Hero should include:
- Name
- Role
- 1–2 sentence positioning
- View work CTA
- Contact CTA
- Small current-status line
- Optional location/timezone
- No giant animated AI orb.

Optional small live indicator:
`Currently building: [project]`

## 7. Project Showcase

Each project card must answer within seconds:
- What is it?
- What did Bijesh do?
- What stack?
- Is it live?
- Can I see the product?
- Is there source code?
- Is it current work?

Card fields:
- Project name
- One-line description
- Category
- Status: Live / In progress / Archived
- Role
- Stack
- Screenshot
- Live Demo
- Source
- Case Study

## 8. Interactive Project Preview — Required

The portfolio should not simply embed every project in an iframe.

Use a tiered preview model:

### Tier A — Live application
For safe, public projects:
- Embed a controlled preview using iframe.
- Open fullscreen.
- Open live site.
- Show a fallback screenshot if embedding is blocked.

### Tier B — Recorded product walkthrough
For projects that cannot be embedded:
- 20–60 second MP4/WebM walkthrough.
- Poster image.
- Controls.
- “Open live” if available.

### Tier C — Interactive simulated preview
For private/client/internal projects:
- Recreate selected screens with real-looking local UI.
- Allow clicking through a safe demo flow.
- Never expose production secrets or private data.

### Tier D — Architecture preview
For backend-heavy/security projects:
- Interactive architecture diagram.
- Request flow.
- Authentication flow.
- Database/API relationship.
- Security boundaries.

Each project page can combine multiple tiers.

## 9. Current / In-Progress Work

Create a dedicated section called **Currently Building**.

Each item:
- Project
- Current phase
- Last updated
- What changed recently
- Stack
- Next milestone
- Progress indicator
- Preview if possible

Example statuses:
`Building`
`Testing`
`Integration`
`Polishing`
`Deployed`

This section should be easy to update from one content file.

## 10. Full-Stack Capability Section

Show the complete development chain:

**Interface → API → Business Logic → Database → Integrations → Deployment → Security**

Example capability groups:
- Frontend: React, Next.js, TypeScript, Tailwind/CSS
- Backend: Django/Python, REST APIs
- Data: MongoDB and other actually-used databases
- Integrations: Stripe, wearables, authentication, email, etc. only where genuinely used
- DevOps: Git, Vercel, deployment workflows
- Security: auth, permissions, encryption, secure API design, validation

## 11. Cybersecurity Presentation

The security area must feel like engineering documentation, not cyberpunk artwork.

Suggested layout:
- Security by design
- Application security
- Identity & access
- API security
- Data protection
- Secure integrations
- Testing & validation

Use diagrams, request examples, permission matrices and short technical notes where real evidence exists.

## 12. Motion

Motion is supportive, not the product.

Use:
- 150–400ms transitions.
- Scroll reveal for major sections.
- Image hover movement.
- Project card expansion.
- Route transitions only where useful.
- Subtle number/status changes.

Respect `prefers-reduced-motion`.

## 13. Accessibility
- Semantic HTML.
- Keyboard navigation.
- Visible focus.
- WCAG-conscious contrast.
- Alt text.
- Reduced motion.
- No interaction dependent only on hover.
- Mobile-first responsive behavior.

## 14. Performance
Targets:
- Lighthouse Performance ≥ 90.
- Avoid unnecessary client components.
- Use Next/Image.
- Lazy-load video/iframe previews.
- Dynamic import heavy interactive modules.
- Avoid WebGL unless a real UX purpose exists.
- Keep initial JavaScript small.

## 15. SEO
Required:
- Metadata API.
- Open Graph.
- Twitter/X card metadata.
- Sitemap.
- Robots.
- Canonical URLs.
- Person JSON-LD.
- Project/article structured metadata where appropriate.
- Per-project SEO metadata.

## 16. Contact
Primary CTA:
**Let's build something useful.**

Contact form:
- Name
- Email
- Company/optional
- Project type
- Message
- Honeypot/spam protection
- Success/error states

Prefer a server-side submission path.

## 17. Content Management

Do not hardcode project content into UI components.

Recommended:
`content/projects/*.mdx`
`content/notes/*.mdx`
`content/experience.ts`
`content/skills.ts`
`content/site.ts`

Adding a project should require content + media, not editing layout components.

## 18. Technical Stack

Required:
- Next.js App Router
- TypeScript
- React
- Tailwind CSS or a small custom CSS token layer
- MDX for case studies/notes
- Vercel deployment

Recommended:
- Framer Motion for restrained motion.
- Zod for validation.
- Server Actions/API route for contact.
- Sentry or equivalent only if actually needed.
- Mermaid or custom SVG for architecture diagrams.

Avoid adding libraries just for visual effects.

## 19. Route Map

`/`
`/projects`
`/projects/[slug]`
`/about`
`/security`
`/notes`
`/notes/[slug]`
`/contact`

Optional:
`/resume`
`/uses`
`/lab`

## 20. Acceptance Criteria

- All meaningful content from the current portfolio is migrated or intentionally improved.
- Homepage communicates role within 5 seconds.
- Projects can be filtered.
- Major projects have dedicated case studies.
- At least one project supports a live/recorded/interactive preview.
- Current work is clearly separated from completed work.
- Security positioning is visible without dominating the entire design.
- Responsive from 320px upward.
- Keyboard accessible.
- Reduced-motion supported.
- SEO metadata complete.
- No placeholder/lorem ipsum content in production.
- No fake metrics, fake testimonials or invented clients.
- Build passes TypeScript/lint.
- Production deployment works.

## 21. Definition of Done

The redesign is complete when the portfolio itself can be shown as a portfolio project: architecture, UI quality, performance, accessibility, project evidence and security thinking are all visible.
