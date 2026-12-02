# My Budget Tracker

Dark-mode responsive personal finance website for December 2026. Built with React, Vite and Supabase (cloud database + email/password auth).

## December 2026 starting budget
- Monthly total: RM1,500.00
- Petrol: RM240.00
- Toll cash/top-up budget: RM140.28 (full toll usage allowance RM172.04 less existing TNG opening balance RM31.76)
- Workday meals: RM345.00 (RM15 x 23 days)
- Google One + YouTube Premium: RM29.40
- Phone: RM47.70
- Needs cash budget total: RM802.38.
- Savings target: RM300.00
- Wants allocation: RM100.00
- Emergency buffer: RM297.62

Note: The app tracks the toll cash/top-up allocation as RM140.28 after crediting the existing RM31.76 TNG balance. Record TNG reloads and toll deductions in the TNG tab, not as daily expenses, to avoid double counting.

## Run locally
1. Install Node.js 18+.
2. Copy `.env.example` to `.env` and fill in your Supabase project URL and anon key.
3. In Supabase SQL Editor, run `supabase.sql`.
4. In Supabase Authentication settings, enable Email provider. For quick personal testing, email confirmation can be disabled; otherwise confirm the signup email.
5. Run `npm install`, then `npm run dev`.

## Deploy
Deploy this folder to Vercel or Netlify as a Vite project. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as environment variables in the hosting dashboard, then deploy. Never put a Supabase service-role key in frontend code.

## Included
- Email/password account creation and login
- Cloud-saved daily expenses
- 80% category and 100% budget alerts
- December category and daily spending charts
- TNG opening balance, top-ups and toll deductions
- Savings deposits and withdrawals
- Per-user database access protected by Supabase Row Level Security

## Monthly allocation settings (updated)
- Every month has its own budget record in `monthly_budgets`.
- Income is split automatically: 70% needs, 10% wants, 20% savings.
- Needs subcategories are editable; their combined allocation cannot exceed the 70% needs limit.
- Workday meals are calculated as daily meal amount × working days (both editable per month).
- Add or remove needs subcategories and save each month's plan independently.
- To enable this update on an existing Supabase project, run the new `monthly_budgets` SQL section at the bottom of `supabase.sql` in SQL Editor.
