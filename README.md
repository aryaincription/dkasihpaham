# The Little Detective Files
**Created by Abe for DKasihpaham.**

A Next.js + Supabase starter for a private seven-digit PIN memory archive.

## Included
- Cute responsive landing page and 7-digit PIN entry.
- Server-side PIN verification using bcrypt hashes.
- Signed, HTTP-only recipient access cookie.
- Private recipient letter and photo gallery display.
- Supabase schema for seven initial recipients and private photo storage.
- Supabase Auth-protected admin login and recipient/letter management.
- Add recipient, edit letter, signature, closing message, active status, and replace PIN.

## Requirements
- Node.js 20+
- Supabase project
- Vercel account (for deployment)

## 1. Install
```bash
npm install
cp .env.example .env.local
```
Fill `.env.local` with values from Supabase Project Settings → API. Generate a long random `RECIPIENT_SESSION_SECRET` (at least 32 characters).

## 2. Configure Supabase
1. Open Supabase → SQL Editor.
2. Run the complete `supabase/schema.sql` file.
3. In Supabase → Authentication → Users, create Abe's admin user.
4. Keep the `recipient-photos` storage bucket private.

The schema creates seven placeholder recipients. Their PIN hashes initially contain `!`, so none of them can unlock until Abe assigns a PIN.

## 3. Run locally
```bash
npm run dev
```
Open http://localhost:3000.

Admin:
- Open `/admin/login`.
- Sign in using the admin user created in Supabase Auth.
- Select a case and assign its 7-digit PIN.
- Edit each recipient's letter and closing message.

## 4. Push to GitHub
Create an empty GitHub repository, then run:
```bash
git init
git add .
git commit -m "Initial Little Detective Files website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```
Never commit `.env.local`.

## 5. Deploy to Vercel
1. Import the GitHub repository into Vercel.
2. Add every variable from `.env.local` to Vercel Project → Settings → Environment Variables.
3. Deploy.
4. Set `NEXT_PUBLIC_SITE_URL` to the deployed website URL and redeploy.

## Security notes
- PIN verification happens on the server and stored PINs are bcrypt hashes.
- Recipient session is a signed HTTP-only cookie and expires after two hours.
- Supabase service-role key is used only by server code. Never expose it as a `NEXT_PUBLIC_` variable.
- The database intentionally has no public RLS policies. All private reads go through server routes.
- Add production rate limiting (for example Upstash Redis) to `/api/unlock` before sharing the website publicly. A simple in-memory limiter is not reliable on serverless deployments.
- Restrict admin account creation in Supabase and enable MFA for the admin account.

## Current implementation scope
The project includes the private gallery read path and private storage signing. The admin dashboard currently manages recipient profiles, letters, PINs, and activation. A drag-and-drop photo upload manager, gallery deletion/reordering interface, and rate-limit provider are not yet implemented and should be added before treating this as production-complete.
