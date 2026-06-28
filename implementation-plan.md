# Implementation Plan

## Completed

- Built the Next.js App Router website.
- Added all primary pages.
- Implemented lead capture APIs.
- Added MongoDB-backed storage with local fallback.
- Added booking, proposal request, newsletter, and thank-you flows.
- Added sitemap, robots, Organization schema, and FAQ schema.
- Simplified the homepage to conversion-critical sections.
- Removed large unused interactive experience code.

## Current Execution Priorities

1. Maintain a focused homepage:
   - Hero
   - What We Do
   - Why B Web Solutions
   - Process
   - Proof themes
   - Standards
   - CTA

2. Improve visual language:
   - use local optimized visual assets
   - avoid stock photography
   - keep one consistent abstract engineering style

3. Production readiness:
   - document environment variables
   - verify build and lint
   - ensure forms work without credentials locally
   - keep credential-dependent email as optional

4. Launch preparation:
   - configure MongoDB Atlas or production Mongo provider
   - configure Resend verified sender
   - configure real domain and Open Graph image

## Non-Goals

- Do not rebuild the project.
- Do not add authentication yet.
- Do not fabricate client metrics, testimonials, or logos.
- Do not add payment functionality until requested.
