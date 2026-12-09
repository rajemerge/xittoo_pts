# पनौती प्राविधिक शिक्षालय — तालीम आवेदन फाराम २०८३
Next.js 16 · Tailwind CSS 4 · Prisma 7 (MySQL, MariaDB adapter) · Zod · jose + bcryptjs. Managed by Xittoo Sewa.

## Setup
```bash
cp .env.example .env        # DATABASE_URL, SESSION_SECRET (32+ chars), ADMIN_* for seeding
npm install
npm run db:push          # creates tables directly, no migration files
npm run db:seed             # optional: creates the first admin (also auto-created on first login with the .env credentials)
npm run dev
```
- Form: `/`  · Admin: `/admin` (email + password, JWT cookie, guarded by `src/proxy.ts` and `requireAdmin()`)
- Re-run `npm run db:seed` with a new ADMIN_PASSWORD to reset that admin's password.

## Photo upload
- Applicants upload a passport photo (resized in the browser to ≤800px JPEG, ≤2 MB, type verified on the server).
- Files are saved to `UPLOAD_DIR` (default `./storage/photos`) and are **not public**: only signed-in admins can view them via `/api/photos/<file>`. Back this folder up and keep it on a persistent disk.

## Stored values
Choice fields are stored in English (e.g. gender `male` / `female` / `other`, employment `employed`) and shown in Nepali in the UI. The mapping is in `src/lib/options.ts`.
