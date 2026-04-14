# MehtaSecure QA Report
Generated: 2026-04-10

## Summary
- Critical: 6
- High: 11
- Medium: 10
- Low: 7

---

## Bugs

### BUG-001 | 🔴 CRITICAL | src/lib/supabase.js
**Title:** Supabase anon key hardcoded and exposed in client-side source
**File:** `src/lib/supabase.js` (line 3)
**Description:** The Supabase project URL and anon key are hardcoded directly in the source file with no environment variable abstraction. While the anon key is technically public, the URL pattern `melxfwpijqviytrutteu.supabase.co` combined with the full JWT exposes the exact project identity. Anyone who inspects the JS bundle can enumerate all Supabase tables, run arbitrary queries permitted by Row Level Security (RLS) rules, and — if RLS is not enforced — read or write all user data, policies, and claims.
**Steps to reproduce:** 1. Open browser DevTools → Sources. 2. Search for `supabase.co` in the bundle. 3. Copy the URL and key. 4. Use `supabase-js` or direct REST API to query `GET /rest/v1/users?select=*`.
**Expected:** Credentials stored in `.env` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) and never committed to source control.
**Actual:** Full credentials are visible in plain text in the committed source file.

---

### BUG-002 | 🔴 CRITICAL | src/pages/Login.jsx
**Title:** Authentication accepts any email with no password check — admin access trivially bypassed
**File:** `src/pages/Login.jsx` (lines 74–103)
**Description:** `handleEmailLogin` logs in any non-empty email string with zero password verification. The only special case is `admin@mehtasecure.com`, which also requires no password. Any visitor can type any email address (including `admin@mehtasecure.com`) and gain full, persisted authentication. There is no credential check against Supabase or any other backend.
**Steps to reproduce:** 1. Navigate to `/login`. 2. Enter `admin@mehtasecure.com` in the email field. 3. Leave the password empty. 4. Click "Login to Portal". 5. Admin dashboard is accessible immediately.
**Expected:** Credentials verified against a backend; admin access requires a correct password.
**Actual:** Full admin access granted to anyone who knows (or guesses) the admin email address.

---

### BUG-003 | 🔴 CRITICAL | src/pages/Checkout.jsx
**Title:** Checkout route is not protected — unauthenticated users can purchase policies
**File:** `src/App.jsx` (line 73); `src/pages/Checkout.jsx` (line 114)
**Description:** The `/checkout/:id` route is rendered under the `Layout` route group with no `ProtectedRoute` wrapper. Any unauthenticated user can navigate directly to `/checkout/1` and complete a mock purchase. When `addPolicy` is called (line 106–119 of Checkout.jsx), `user?.email` is `undefined`, so the policy is stored with `userId: 'Guest'`. This policy is then written to `localStorage` under a `mehtaPolicies` key that belongs to no user and will appear for the next real user who logs in on the same device (see `getPersistedPolicies` fallback logic in appStore.js line 17).
**Steps to reproduce:** 1. Log out (or open a private window). 2. Navigate directly to `/checkout/1`. 3. Fill in nominee and payment details. 4. Complete "payment". 5. A policy with `userId: 'Guest'` is created in localStorage.
**Expected:** Unauthenticated users should be redirected to `/login?returnTo=/checkout/1`.
**Actual:** Policy purchase completes without authentication; orphaned policy data stored.

---

### BUG-004 | 🔴 CRITICAL | src/store/appStore.js
**Title:** `getPersistedPolicies` leaks other users' localStorage policies to newly logged-in users
**File:** `src/store/appStore.js` (lines 11–18)
**Description:** The `getPersistedPolicies` function includes a legacy fallback: when no policies matching the current user's email are found, it returns **all** policies that have no `userId` field (`p => !p.userId`). Policies purchased as `Guest` (BUG-003) or by older app versions without the `userId` field will be silently displayed to any new user. Combined with the Dashboard's `displayPolicy = activePolicy || MOCK_POLICY` pattern, a real user could see another person's active policy card on their dashboard.
**Steps to reproduce:** 1. Complete a guest checkout (BUG-003) so a policy without a valid `userId` is in localStorage. 2. Log in as a different user. 3. Open Dashboard — the guest policy appears in "My Policies".
**Expected:** Only policies belonging to the authenticated user are displayed.
**Actual:** Legacy/guest policies bleed into the next user's dashboard.

---

### BUG-005 | 🔴 CRITICAL | src/pages/Dashboard.jsx
**Title:** Document Vault uploads are stored only in component state — all files lost on page refresh
**File:** `src/pages/Dashboard.jsx` (lines 313–322, 568–607)
**Description:** The `documents` state array holds uploaded file metadata in memory only. No upload to Supabase Storage occurs, and the array is not persisted to `localStorage`. Every page navigation or browser refresh empties the vault. Users who believe they have securely stored medical documents have actually stored nothing.
**Steps to reproduce:** 1. Log in and navigate to Dashboard → Doc Vault. 2. Upload a file. 3. The file name appears in the list. 4. Refresh the page. 5. The vault is empty.
**Expected:** Files are uploaded to Supabase Storage (or at minimum persisted metadata to localStorage/Supabase).
**Actual:** All uploaded document references are silently lost on any navigation or refresh.

---

### BUG-006 | 🔴 CRITICAL | src/pages/Blog.jsx + src/pages/HospitalFinder.jsx
**Title:** Auto-seeding Supabase from the frontend creates duplicate records on concurrent sessions
**File:** `src/pages/Blog.jsx` (lines 116–138); `src/pages/HospitalFinder.jsx` (lines 29–56)
**Description:** Both pages fetch a `count` from Supabase and, if it equals 0, immediately `insert` seed data. Two browser tabs opening the page simultaneously will both see `count === 0` before either insert completes, resulting in duplicate blog articles and hospital records being written to the database. Additionally, this seeding logic runs on every page load when the count is 0, so a failed prior seed attempt could trigger a partial re-seed. Seeding from an unauthenticated frontend also bypasses any admin-only data management intent.
**Steps to reproduce:** 1. Start with an empty Supabase `blogs` table. 2. Open `/blog` in two browser tabs within 1 second of each other. 3. Check the `blogs` table in Supabase Studio — duplicate rows exist.
**Expected:** Seed data managed via Supabase dashboard or a migration script; no client-side seeding.
**Actual:** Race condition causes duplicate records; seeding occurs on every user visit when table is empty.

---

### BUG-007 | 🟠 HIGH | src/pages/Checkout.jsx
**Title:** Net Banking payment tab has no validation — Pay button fires with no bank selected
**File:** `src/pages/Checkout.jsx` (lines 370–379, 86–98)
**Description:** The `validate()` function only checks card fields (when `payTab === 'card'`) and UPI ID format (when `payTab === 'upi'`). When `payTab === 'netbanking'`, no validation is performed. The bank buttons in the Net Banking tab are presentational only and do not set any state variable. A user can click "Pay ₹X Securely" immediately after selecting Net Banking with no bank chosen; the payment proceeds to the `processing` → `success` state.
**Steps to reproduce:** 1. Navigate to `/checkout/1` (as logged-in user). 2. Complete Nominee step. 3. On Payment step, click "Net Banking" tab. 4. Do not select any bank. 5. Click "Pay". 6. Payment succeeds.
**Expected:** Net Banking requires a bank to be selected before payment can proceed; error shown otherwise.
**Actual:** Payment succeeds with no bank selected.

---

### BUG-008 | 🟠 HIGH | src/pages/Checkout.jsx
**Title:** Success screen Policy Number is generated independently from the actual stored policy ID
**File:** `src/pages/Checkout.jsx` (line 461)
**Description:** The success screen displays `MS{Date.now().toString().slice(-8)}` as the policy number. However, `addPolicy` in appStore.js (line 66) generates the actual stored ID as `MS` + `Math.random().toString(36).substr(2, 9).toUpperCase()`. These two IDs are always different. The user is shown a policy number on the confirmation screen that does not match the policy saved in their dashboard.
**Steps to reproduce:** 1. Complete a checkout. 2. Note the Policy No. on the success screen (e.g., `MS12345678`). 3. Navigate to Dashboard → My Policies. 4. The policy ID shown is a different alphanumeric string.
**Expected:** Success screen displays the same ID as the saved policy.
**Actual:** Two different IDs are generated; the one shown to the user is meaningless.

---

### BUG-009 | 🟠 HIGH | src/pages/GetQuote.jsx
**Title:** `resetQuote` in quoteStore wipes nearly all fields — subsequent Plans page shows wrong data
**File:** `src/store/quoteStore.js` (line 68)
**Description:** `resetQuote` only resets a small subset of fields: `{ insuranceType, category, members, age, sumInsuredLakhs, coverType }`. Fields like `name`, `phone`, `email`, `dob`, `city`, `state`, `pincode`, and all health condition flags are not cleared. If a user completes one quote, resets, and starts a new quote, the Plans page and Checkout will carry stale personal information from the previous session — including health conditions that affect premium calculations.
**Steps to reproduce:** 1. Complete GetQuote as User A (with specific health conditions). 2. Call `resetQuote` (e.g., by clicking "Change type" and going back). 3. Start a new quote with different details. 4. Navigate to Plans — premiums are still calculated with User A's health conditions.
**Expected:** `resetQuote` clears all fields to initial defaults.
**Actual:** Stale personal data and health conditions persist.

---

### BUG-010 | 🟠 HIGH | src/pages/Dashboard.jsx
**Title:** Claim modal (`showClaimModal`) shares `claimForm` state with the wizard — submitting from modal corrupts wizard state
**File:** `src/pages/Dashboard.jsx` (lines 200–232)
**Description:** The `claimForm` state object is shared between the full 4-step claim wizard and the quick-access claim modal. Both entry points mutate the same `claimForm`. If a user opens the wizard (from Claims tab), partially fills it in, then opens the modal (from Overview or Policies tab) and submits, the `submitClaim(fromModal=true)` call uses whatever the wizard had typed. Similarly, `resetClaimModal` resets `claimForm`, which will erase any in-progress wizard data if the user then returns to it.
**Steps to reproduce:** 1. Go to Claims tab → File New Claim. 2. Type "Apollo" in the Hospital field (Step 1). 3. Without submitting, click Dashboard tab → "File a Claim". 4. The modal pre-populates with "Apollo". 5. Reset modal — wizard hospital field is now blank.
**Expected:** Wizard and modal use separate form state instances.
**Actual:** Shared state causes cross-contamination between two distinct UI flows.

---

### BUG-011 | 🟠 HIGH | src/pages/ProductDetail.jsx
**Title:** "Buy Now" skips ProtectedRoute check — unauthenticated users are sent to GetQuote but `pendingCheckout` in sessionStorage is never cleared on auth failure
**File:** `src/pages/ProductDetail.jsx` (lines 20–28); `src/pages/GetQuote.jsx` (lines 263–272)
**Description:** When an unauthenticated user clicks "Buy Now", `sessionStorage.setItem('pendingCheckout', id)` is called, then `navigate('/get-quote')`. However `/get-quote` is a `ProtectedRoute` (App.jsx line 63–67), so the user is immediately redirected to `/login`. `sessionStorage` still holds the `pendingCheckout` key. After login, the user lands at `returnTo=/get-quote` and enters the quote flow; when they reach step 4 (loading), GetQuote reads `pendingCheckout` and navigates to checkout. This accidentally **bypasses** the quote flow for future visits: if the user navigates to any product and clicks "Buy Now" a second time (even with a valid quote), the stale `pendingCheckout` key from a previous abandoned session could redirect them immediately to an unintended checkout.
**Steps to reproduce:** 1. Log out. 2. Navigate to `/product/1`. 3. Click "Buy Now" — `pendingCheckout=1` is stored. 4. Log in. 5. Manually navigate to `/product/2`, click "Buy Now" — `pendingCheckout=2` is stored. 6. Complete the quote form through step 4. 7. The redirect goes to `/checkout/2` correctly this time, but if step 5 is skipped and the user goes to `/get-quote` directly, the stale `pendingCheckout=1` may fire.
**Expected:** `pendingCheckout` is cleared if the user does not complete the flow from a product page; or ProtectedRoute redirects preserve the full `returnTo=/product/1` path.
**Actual:** Stale sessionStorage key can redirect the user to an unintended checkout.

---

### BUG-012 | 🟠 HIGH | src/pages/Admin.jsx
**Title:** Admin role can be set by any admin user — no confirmation or audit log
**File:** `src/pages/Admin.jsx` (lines 523–528)
**Description:** The Edit User modal includes a Role dropdown with options `user` and `admin`. Any logged-in admin can promote any user to admin or demote other admins to users with a single click. There is no confirmation dialog, no audit log written, and no backend guard. Since authentication is also trivially bypassed (BUG-002), an attacker who gains admin access can escalate all users or create new admin accounts.
**Steps to reproduce:** 1. Log in as `admin@mehtasecure.com`. 2. Go to Admin → Users. 3. Click Edit on any user. 4. Change Role to "admin". 5. Click Save — user now has admin access in the database.
**Expected:** Role changes require secondary confirmation; an audit log records who changed what and when.
**Actual:** Role changes applied silently with one click.

---

### BUG-013 | 🟠 HIGH | src/pages/Plans.jsx
**Title:** Feature filter logic is inverted and based on wrong attributes — filters produce incorrect results
**File:** `src/pages/Plans.jsx` (lines 40–48)
**Description:** The feature filter for "No Room Rent Cap" is triggered when `plan.premium.totalAnnual < 15000` — a premium threshold has no semantic relationship to room rent limits. "Unlimited Restore" is triggered when `claimRatio > 95`, also semantically incorrect. "Maternity Cover" and "OPD Benefits" are inferred from insurer name strings. These heuristics are wrong: a user filtering for "Unlimited Restore" will see plans with a high claim ratio regardless of whether the product data actually includes a restore benefit. The actual `restore`, `maternity`, and `opd` fields exist on the product objects from `PRODUCTS` data but are not consulted.
**Steps to reproduce:** 1. Navigate to `/plans` after completing a quote. 2. Select the "Unlimited Restore" feature filter. 3. Compare results with actual `restore` field in product data.
**Expected:** Feature filters read actual boolean fields (`restore`, `maternity`, `opd`) from the plan data.
**Actual:** Filters use incorrect proxies (premium threshold, claim ratio, company name), producing misleading results.

---

### BUG-014 | 🟠 HIGH | src/pages/BlogPost.jsx
**Title:** Blog post route uses numeric ID but Blog listing links via slug — articles are always 404 when navigating from blog list
**File:** `src/pages/BlogPost.jsx` (lines 214); `src/pages/Blog.jsx` (navigating via `article.slug` or `article.id`)
**Description:** The hardcoded `articles` array in BlogPost.jsx uses numeric `id` fields (1–6). The `hardcodedArticle` lookup is `articles.find(a => a.id === parseInt(id, 10))`. However, the Blog listing page navigates to articles using slugs (e.g., `choose-right-health-insurance-2025`). `parseInt('choose-right-health-insurance-2025', 10)` returns `NaN`. The Supabase fetch may return data if the slug matches a DB record, but when Supabase is empty or unreachable, `fetchedArticle` is null and `hardcodedArticle` is also null — the "Article Not Found" page is shown for all articles navigated from the Blog listing.
**Steps to reproduce:** 1. Navigate to `/blog`. 2. Click any article card. 3. The URL becomes `/blog/choose-right-health-insurance-2025` (slug). 4. Supabase fetch times out or returns no data. 5. "Article Not Found" is displayed.
**Expected:** Blog listing navigates by numeric ID (matching hardcoded articles), or BlogPost resolves slugs against hardcoded articles without relying solely on Supabase.
**Actual:** Slug-based navigation always fails the hardcoded fallback lookup.

---

### BUG-015 | 🟠 HIGH | src/pages/Dashboard.jsx
**Title:** `displayPolicy` always shows MOCK_POLICY for users with no real policies, making the dashboard misleading
**File:** `src/pages/Dashboard.jsx` (lines 14–23, 154)
**Description:** `const displayPolicy = activePolicy || MOCK_POLICY`. If a user has no purchased policies, the dashboard prominently shows a fake "STAR Health Shield" policy card with a valid-looking policy number generated at module load time (`'MS' + Date.now().toString().slice(-8)`). The "Download Policy" and "File a Claim" buttons are fully functional and operate on this fake policy. A user who files a claim against `MOCK_POLICY` will submit a real Supabase record linked to a non-existent policy ID.
**Steps to reproduce:** 1. Log in as a new user with no policies. 2. Open Dashboard → Overview. 3. A policy card for "STAR Health Shield" appears with an active status indicator. 4. Click "File a Claim" and submit — claim is inserted into Supabase with a fake policy_id.
**Expected:** Users with no policies see an empty state with a CTA to get a quote; no fake policy data displayed.
**Actual:** Mock policy displayed as real; actions on it write invalid data to Supabase.

---

### BUG-016 | 🟠 HIGH | src/pages/PolicyDetail.jsx
**Title:** "File a Claim" button uses URL query param navigation that has no effect — query param is never read
**File:** `src/pages/PolicyDetail.jsx` (line 269)
**Description:** The "File a Claim" button navigates to `/dashboard?tab=claims`. However, the Dashboard component reads its `activeTab` from `useState('overview')` and never reads URL query parameters. The `?tab=claims` query string is silently ignored. The user lands on the Dashboard at the Overview tab, not the Claims tab.
**Steps to reproduce:** 1. Navigate to any policy detail page (`/policy/:id`). 2. Click "File a Claim". 3. Dashboard opens at the Overview tab, not the Claims tab.
**Expected:** Navigation to `/dashboard?tab=claims` activates the Claims tab.
**Actual:** Tab query parameter is ignored; user lands on Overview.

---

### BUG-017 | 🟡 MEDIUM | src/pages/GetQuote.jsx
**Title:** Family member health step initializes member list only when `membersHealthLocal.length !== derived.length` — going back and changing selection does not reset member conditions
**File:** `src/pages/GetQuote.jsx` (lines 249–257)
**Description:** The `useEffect` that initializes `membersHealthLocal` only runs when the array length changes. If a user selects "Me + Spouse" (2 members), fills in health conditions, then goes back and selects "Me + 2 Kids" (also 2 members but different roles), the derived length is still 2. The condition `membersHealthLocal.length !== derived.length` is false, so the array is **not** re-initialized. The second member's conditions from the Spouse are carried over to Child 1 under a new relation label.
**Steps to reproduce:** 1. In GetQuote, select "Family Floater". 2. On Step 2, select "Me + Spouse". 3. On Step 3, mark Spouse as diabetic. 4. Go back to Step 2. 5. Select "Me + 1 Kid". 6. Return to Step 3 — Child 1 still has the diabetic condition from Spouse.
**Expected:** Changing family composition resets all member health data.
**Actual:** Health conditions from previous member selection persist under new member labels.

---

### BUG-018 | 🟡 MEDIUM | src/pages/Login.jsx
**Title:** OTP login generates a deterministic email (`user+{last4digits}@mobile.in`) — two users with the same last 4 phone digits share an account
**File:** `src/pages/Login.jsx` (line 54)
**Description:** `const userObj = { email: 'user+${phone.slice(-4)}@mobile.in', ... }`. Two users with phone numbers `9876543210` and `1234563210` both generate email `user+3210@mobile.in`. They will be upserted to the same Supabase `users` row (conflict on `email`), share the same `supabaseUserId`, and see each other's policies.
**Steps to reproduce:** 1. Log in via OTP with phone `9876543210`. 2. Purchase a policy. 3. Log out. 4. Log in via OTP with phone `1234563210`. 5. The policy from step 2 appears in the second user's dashboard.
**Expected:** OTP users are identified by their full phone number (e.g., `user_9876543210@mobile.in`) or a proper phone-based lookup.
**Actual:** Users sharing the last 4 phone digits are merged into one account.

---

### BUG-019 | 🟡 MEDIUM | src/pages/Checkout.jsx
**Title:** Premium calculation crashes with `NaN` when `product.baseRate` is undefined for an unknown product ID
**File:** `src/pages/Checkout.jsx` (line 66)
**Description:** `Math.round(product.baseRate * (quoteData.sumInsuredLakhs / 5) * 12 * 1.18)`. If `product` is found via `PRODUCTS.find` but happens to have an undefined `baseRate`, this evaluates to `NaN`. All premium displays (`₹NaN`), GST calculations, and the payment button label become `₹NaN`. The payment cannot be completed because `NaN.toLocaleString()` throws.
**Steps to reproduce:** 1. Add a product entry to `PRODUCTS` without a `baseRate` field. 2. Navigate to `/checkout/<that-id>`. 3. All monetary values show `₹NaN` and the page is broken.
**Expected:** Fallback/default `baseRate` used, or a clear "plan configuration error" message shown.
**Actual:** `NaN` propagates through all price displays.

---

### BUG-020 | 🟡 MEDIUM | src/pages/Dashboard.jsx
**Title:** Supabase policy sync in `useEffect` runs with empty dependency array but reads store state inside — stale closure risk
**File:** `src/pages/Dashboard.jsx` (lines 250–310)
**Description:** The `useEffect` has `[]` as the dependency array, meaning it runs once on mount. Inside, it calls `useAppStore.getState().purchasedPolicies` and `useAppStore.getState().user` to read current state. If the component mounts before authentication is fully restored from `localStorage` (e.g., on a slow device, initial state hydration is async), `supabaseUserId` and `user` will both be `null`, the effect returns early, and policies are never synced from Supabase for that session. The user must manually reload to trigger the sync.
**Steps to reproduce:** 1. Log in. 2. On a slow network, open Dashboard immediately. 3. The Supabase policy sync `if (!sid && !currentUser?.email) return` fires before the store is hydrated. 4. Dashboard shows only localStorage policies, missing any Supabase-only policies.
**Expected:** Effect re-runs when `supabaseUserId` or user changes, or an explicit retry mechanism exists.
**Actual:** On slow loads, the sync silently skips.

---

### BUG-021 | 🟡 MEDIUM | src/pages/Compare.jsx
**Title:** `bestValueId` and `cheapestId` are always identical — "Best Value" crown is always shown on the cheapest plan regardless of actual value
**File:** `src/pages/Compare.jsx` (lines 25–27)
**Description:** `const bestValueId = sortedByPrice[0].companyId` — this is set to the cheapest plan, identical to `cheapestId`. The comment in the code even notes this is "simplified logic". The "Best Value" badge is therefore always applied to the cheapest plan, not the plan with the best combination of price and claim ratio. Users relying on this badge to make purchase decisions are misled.
**Steps to reproduce:** 1. Add two plans to comparison — one cheap with low claim ratio, one slightly more expensive with excellent claim ratio. 2. Navigate to `/compare`. 3. The cheap plan shows "Best Value" even if it has a significantly worse claim settlement ratio.
**Expected:** Best value calculation considers both price and claim ratio (or is labeled "Cheapest" if that's all it measures).
**Actual:** "Best Value" crown is always placed on cheapest plan, misleading users.

---

### BUG-022 | 🟡 MEDIUM | src/pages/Profile.jsx
**Title:** Profile page shows no loading skeleton or error state when `supabaseUserId` is null — silently shows blank pre-populated form
**File:** `src/pages/Profile.jsx` (lines 31–33)
**Description:** When `supabaseUserId` is null (e.g., after email login before Supabase upsert completes, or if the upsert silently failed), `fetchProfile` returns immediately without fetching. The form is shown pre-populated only with `user.name` (from store) and `user.email`, with all other fields empty. There is no indication to the user that their profile failed to load — they may believe their city/state/occupation fields are genuinely empty and inadvertently overwrite existing data by clicking Save, which would upsert a partial profile.
**Steps to reproduce:** 1. Log in via email. 2. If the Supabase upsert in Login silently fails, `supabaseUserId` remains null. 3. Navigate to Profile — form appears empty except for email-derived name. 4. Click Save — existing Supabase profile is overwritten with empty fields.
**Expected:** When `supabaseUserId` is null, show a message explaining why profile couldn't be loaded, with a retry option.
**Actual:** Silent empty form shown; save can overwrite existing data with blanks.

---

### BUG-023 | 🟡 MEDIUM | src/pages/GetQuote.jsx
**Title:** `occupation` and `annualIncome` fields have no schema validation — step 1 passes with empty values
**File:** `src/pages/GetQuote.jsx` (lines 409–428); `src/store/quoteStore.js` (lines 5–66)
**Description:** The Zod schema for step 1 (`step1Schema`) does not include `occupation` or `annualIncome`. Both fields are optional with no validation. They are stored in `quoteData` and used for presentation in the quote/checkout, but if left empty (default `''`), the Plans page and checkout will show an empty occupation and income, and these fields will never be written to Supabase when Checkout calls `addPolicy`.
**Steps to reproduce:** 1. Navigate to `/get-quote`. 2. Skip selecting occupation and income. 3. Click Continue — the form advances without these fields.
**Expected:** Occupation and income are either marked required (with schema validation) or explicitly labeled optional in the UI with clear consequences documented.
**Actual:** Fields silently accepted as empty; no indication of downstream impact.

---

### BUG-024 | 🟡 MEDIUM | src/pages/Admin.jsx
**Title:** `useToast` hook is instantiated inside every Admin sub-component — multiple `ToastContainer` instances render simultaneously, causing duplicate toasts
**File:** `src/pages/Admin.jsx` (lines 230–248, used in UsersTab line 397, LeadsTab line 687, LeadDetail line 840)
**Description:** Each tab component calls `const { toast, ToastContainer } = useToast()` creating its own state array. When multiple tabs have been rendered (React keeps them mounted), each `ToastContainer` renders independently into the DOM. A single save action can trigger multiple overlapping toast notifications stacked in the top-right corner.
**Steps to reproduce:** 1. Open Admin → Users tab. 2. Open Admin → Leads tab. 3. Edit a lead and save. 4. Two toast notifications appear simultaneously.
**Expected:** A single shared toast system (e.g., `react-hot-toast` already imported in the project) used across all admin components.
**Actual:** Multiple `ToastContainer` instances render overlapping toasts.

---

### BUG-025 | 🟡 MEDIUM | src/pages/Dashboard.jsx
**Title:** Renewal date calculation in "Too Early to Renew" modal crashes when `displayPolicy.renewalDate` is undefined
**File:** `src/pages/Dashboard.jsx` (line 1054)
**Description:** `new Date(new Date(displayPolicy.renewalDate) - 30 * 24 * 60 * 60 * 1000)` — if `displayPolicy` is `MOCK_POLICY` and `renewalDate` is a valid value, this works. However, if a real policy from Supabase has a `null` or missing `renewal_date` field, `new Date(null)` returns a valid date (epoch), `displayPolicy.renewalDate` becomes `null`, and the subtraction produces `NaN`. `new Date(NaN).toLocaleDateString()` returns `"Invalid Date"`, which is displayed in the modal.
**Steps to reproduce:** 1. Insert a policy into Supabase with `renewal_date = null`. 2. Log in as that user. 3. Click "Renew Now" on the dashboard. 4. Modal shows "Invalid Date".
**Expected:** Graceful fallback when renewal date is missing.
**Actual:** "Invalid Date" is displayed in the renewal modal.

---

### BUG-026 | 🟢 LOW | src/components/layout/Navbar.jsx
**Title:** `isHeroPage` check does not include all hero-style pages — `/hospitals` path listed but actual route is `/hospitals` (correct) yet it misses `/about`, `/contact`
**File:** `src/components/layout/Navbar.jsx` (line 34)
**Description:** `const isHeroPage = ['/', '/blog', '/hospitals'].includes(location.pathname)`. The About and Contact pages also have dark hero banners with white text sections, but they are not in `isHeroPage`. On these pages, the initial navbar renders with `text-navy` on a navy background hero, making all nav links invisible (navy text on navy background) until the user scrolls past 20px.
**Steps to reproduce:** 1. Navigate to `/about` or `/contact` from a fresh page load. 2. Look at the navbar before scrolling.
**Expected:** Nav link text is legible on hero-style pages.
**Actual:** Navy text on navy background makes nav links invisible.

---

### BUG-027 | 🟢 LOW | src/pages/Admin.jsx
**Title:** Admin stats card labels "Active Policies" but counts all policies regardless of status
**File:** `src/pages/Admin.jsx` (line 310)
**Description:** The stat card label says "Active Policies" but the count comes from `supabase.from('policies').select('id', { count: 'exact', head: true })` which counts all policies with no `status` filter. The actual active count is computed separately in `revenue` via `.filter(p => p.status === 'Active')`, but the card uses the total count.
**Steps to reproduce:** 1. Create some cancelled or expired policies in Supabase. 2. Open Admin Overview. 3. "Active Policies" card shows a number higher than the actual count of status='Active' policies.
**Expected:** Label says "Total Policies" or the query filters by `status = 'Active'`.
**Actual:** Misleading label on a metric card.

---

### BUG-028 | 🟢 LOW | src/pages/Checkout.jsx
**Title:** Card preview on payment form displays raw formatted card number including spaces as entered — does not mask digits for security
**File:** `src/pages/Checkout.jsx` (lines 289–290)
**Description:** The live card preview shows the full card number as the user types without masking any digits. While this is a UI feature in many checkout flows, there is no masking option and the number is rendered in a `<div>` in plain DOM, making it trivially readable by any browser extension or screen recording that captures the page.
**Steps to reproduce:** 1. Navigate to Checkout → Payment step → Card tab. 2. Type a card number. 3. The full 16 digits appear in the card preview widget.
**Expected:** Only last 4 digits visible after entry; preceding digits masked with `•`.
**Actual:** Full card number visible at all times in the preview.

---

### BUG-029 | 🟢 LOW | src/pages/HospitalFinder.jsx
**Title:** AIIMS Delhi data inconsistency between hardcoded data and seed data
**File:** `src/pages/HospitalFinder.jsx` (line 14); `src/pages/Admin.jsx` (line 90)
**Description:** In `HospitalFinder.jsx`, AIIMS Delhi has `cashless: true`. In `Admin.jsx`'s `SEED_HOSPITALS`, AIIMS Delhi has `cashless: false`. Since both files seed the same `hospitals` table but the seed runs independently, the value that ends up in Supabase depends on which page loads first. The `HospitalFinder` page always seeds from its own copy (when the table is empty), so AIIMS Delhi shows as cashless — which is factually incorrect (AIIMS is a government hospital that typically does not support private insurance cashless claims).
**Steps to reproduce:** 1. Open `/hospitals` — AIIMS Delhi shows a cashless badge. 2. Open Admin panel → Hospitals — AIIMS shows as non-cashless if Admin seeded first.
**Expected:** Single source of truth for hospital data; AIIMS should consistently show `cashless: false`.
**Actual:** Conflicting data across two seed sources.

---

### BUG-030 | 🟢 LOW | src/pages/Dashboard.jsx
**Title:** "Active Policies" stat card hardcodes `|| 1` — always shows at least 1 even for new users
**File:** `src/pages/Dashboard.jsx` (line 392)
**Description:** `{ label: 'Active Policies', val: purchasedPolicies.length || 1 }` — if a user has no policies, the stat card displays "1" instead of "0". This is cosmetically misleading and inconsistent with other stat cards which show accurate numbers.
**Steps to reproduce:** 1. Log in as a new user with no policies. 2. Look at Dashboard Overview stat cards. 3. "Active Policies" shows "1".
**Expected:** "Active Policies" shows "0" when the user has no policies.
**Actual:** Shows "1" due to `|| 1` fallback.

---

### BUG-031 | 🟢 LOW | src/pages/Dashboard.jsx
**Title:** Dashboard Profile tab is a placeholder — navigating to it shows only static text with no actual functionality
**File:** `src/pages/Dashboard.jsx` (lines 922–937)
**Description:** The "Profile" tab in the Dashboard sidebar renders a static paragraph: "Profile management with KYC verification... would be accessible here in the full version." The actual Profile page at `/profile` (which is fully implemented) is never linked from this tab. Users who click the Profile tab in the dashboard are told a feature doesn't exist, when it actually does at a different route.
**Steps to reproduce:** 1. Log in. 2. Go to Dashboard. 3. Click "Profile" in sidebar.
**Expected:** Profile tab either renders the Profile page content or navigates to `/profile`.
**Actual:** Static placeholder text with no link to the implemented Profile page.

---

### BUG-032 | 🟢 LOW | src/pages/GetQuote.jsx
**Title:** Step indicator shows wrong step count for group/travel types — `stepLabels` has 3 labels but indicator renders up to step 3 while step 4 is the loading screen
**File:** `src/pages/GetQuote.jsx` (lines 290–296, 368)
**Description:** `STEP_LABELS` for all insurance types has 3 items (e.g., `['Basic Info', 'Who to Cover', 'Health Check']`). The `StepIndicator` is shown for steps 1–3 (`step <= 3`). `current={step}` means when the user is on step 3 (last form step), the third dot is highlighted but labeled step 3 of 3. When step 4 (loading) is shown, the indicator is hidden. This is correct visually, but the step counter passed to `StepIndicator` is `current={step}` where step 1 maps to the first label. For the group insurance type, step 2 is "Company Info" and step 3 is "Coverage", which is correct. However for travel type, step 3 shows "Health Check" despite the travel flow having no individual health conditions step.
**Steps to reproduce:** 1. Select "Travel Insurance" in GetQuote. 2. Advance to step 3. 3. The step indicator says "Health Check" but the form content is about trip health details.
**Expected:** Step labels accurately reflect the current step content for each insurance type.
**Actual:** "Health Check" label shown for travel step 3, which is confusing given the different context.

---

*End of QA Report*
