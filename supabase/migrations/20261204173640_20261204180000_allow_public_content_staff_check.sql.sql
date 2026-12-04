/*
# Restore public content reads and document the staff-role editor access

1. Plain-language summary
- Public pages use one shared row-level security condition: published content is visible to visitors, while staff can also see unpublished content.
- That condition calls the protected `is_staff()` helper. The helper was executable only by signed-in users, so anonymous visitors received HTTP 401/42501 before the published-content condition could be evaluated.
- This migration allows the anonymous role to execute the read-only `is_staff()` helper. The helper still runs with its fixed, protected search path and only returns a boolean; it does not expose staff data.

2. Modified database functions
- `public.is_staff()` — grants EXECUTE to `anon` so public content policies can evaluate safely.

3. Security
- No table, row, column, or role data is changed.
- No RLS policy is disabled or loosened.
- The function remains SECURITY DEFINER with a fixed search path and returns only whether the current request belongs to staff.
- Authenticated staff permissions remain unchanged.

4. Important notes
- This fixes public reads for news, events, activities, gallery, places, and team pages.
- No membership or private submission data becomes public through this grant.
*/

GRANT EXECUTE ON FUNCTION public.is_staff() TO anon;
