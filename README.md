# Next.js Better Auth starter

A Next.js App Router starter demonstrating email and password authentication with Better Auth, PostgreSQL, and email verification through Resend.

## Requirements

- Node.js and npm
- A PostgreSQL database
- A Resend account and a verified sender address

## Configuration

Create a local `.env.local` file with the following values:

```dotenv
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE
BETTER_AUTH_SECRET=replace-with-a-long-random-secret
BETTER_AUTH_URL=http://localhost:3000
RESEND_API_KEY=replace-with-your-resend-api-key
EMAIL_FROM=Your App <verified@example.com>
```

Use credentials for your own services and keep the file out of version control. The `better-auth_migrations/` directory contains database migrations; review and apply the appropriate migrations to your database before using authentication.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Email verification requires working Resend credentials and a verified sender.

## Project structure

- `app/(auth)` contains authentication pages; `app/api` contains API routes.
- `utils/auth.ts` configures Better Auth and the PostgreSQL connection.
- `utils/sendEmail.tsx` sends verification email through Resend.

## Checks

```sh
npm run lint
npm run build
```

The build and authentication flow require appropriate environment configuration. Verify email delivery and error handling before production deployment.
