# Project Instructions

## Technology and architecture

- Use Next.js App Router and TypeScript.
- Keep the existing visual styles and layout. Do not redesign or restyle existing pages unless explicitly requested.
- Use Sanity only for publishable content.
- Use Supabase for member data, submissions, and donations.
- Use Resend for email.
- Use Paystack for payments.

## Data and server rules

- Validate all input on the server, even when it is also validated in the UI.
- Never show a success state unless the server has confirmed the operation succeeded.
- Keep secrets only in server environment variables. Never expose secrets to client components or browser code.
- Keep payment, email, database, and other privileged operations in server-side code.

## Change workflow

- Before multi-file changes, list the files expected to change and explain the implementation plan.
- After completing any task, tell the user how to test it.
