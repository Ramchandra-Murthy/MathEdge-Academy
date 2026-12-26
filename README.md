# MathEdge Academy

Online one-to-one Mathematics and Quantitative Finance tutoring platform.

## Application

The Next.js application is in `mathedge-web/`.

### Requirements
- Node.js 20.9 or newer
- npm
- A Supabase project

### Local setup

1. Open the application folder:

   ```bash
   cd mathedge-web
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create `.env.local` in `mathedge-web/` using `.env.example` as a guide. Enter your own Supabase project URL, publishable key, and site URL. Never commit real environment credentials.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Verify the production build:

   ```bash
   npm run build
   ```

## Current application routes

- `/` — Public homepage
- `/register` — Student registration
- `/login` — Student login
- `/forgot-password` — Password reset request
- `/reset-password` — Set a new password
- `/student/dashboard` — Student dashboard
- `/student/profile` — Student profile

## Backup and change workflow

- Commit and push application changes to GitHub regularly.
- Keep `.env.local` out of Git; it contains environment-specific configuration.
- Run `npm run build` before considering a change verified.
- Keep `package-lock.json` committed so dependency installs are reproducible.

## Important

The current student portal is an initial implementation. Class booking, payments, tutor administration, and production database access policies still need to be designed and tested before launch.
