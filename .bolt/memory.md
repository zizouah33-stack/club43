# Project memory

## Product intent & audience

- Arabic-language membership management system for a club (نادي) — admin dashboard + member-facing views + public site content.
- Core flow: membership application form (17 fields) → admin approval → member profile + digital membership card generation.
- Public pages (visitor, unauthenticated): gallery (معرض), news (أخبار), activities (أنشطة), about/team (من نحن) — read published content without login.
- Audience: Arabic-speaking admins and club members; UI is RTL Arabic-first.

## Brand personality & voice

- Formal, official tone suited to institutional/club documents (بطاقة الانخراط، النظام الداخلي).
- Arabic labels and section headings; UI copy fully in Arabic.

## Visual design & UX direction

- Vite + React, JSX, Tailwind CSS, lucide-react icons; `@/` path alias for imports.
- Membership card is drawn on an official template image (`public/templates/بطاقة_الانخراط.jpeg`) with name, membership number, and QR code (QR encodes membership number only); output via PNG download or direct print.
- Admin profile page: 8 organized Arabic sections, "الملف الكامل" entry from members list, inline field editing with change logging, full print support; empty fields show «لم يتم تقديم هذه المعلومة».
- Membership classification (الصفة) shown in profile header as a badge with an adjacent «تعديل الصفة» editor button — dropdown of منخرط / عضو / عضو شرفي / من رئاسة النادي, saved via secure admin service and logged in the profile change history.

## Decisions, constraints & rationale

- All 17 application form fields copied to the member record on approval (personal info, contact, education/occupation, interests, motivation, guardian name/phone/consent, internal-rules acceptance, submission date, membership number).
- Card auto-created on approval as version 1, active; reactivation restores it without changing the membership number.
- Suspension (الإيقاف) and expulsion (الطرد) automatically invalidate the card.
- `member_role` (الصفة) is updatable by admins through a secure admin service that verifies admin privileges; members cannot change their own role.
- Security model: members read only their own card/history; admins read all; browser/client cannot directly mutate membership numbers, classifications, or version history (enforced in edge functions).
- RLS pattern: public read policies on content tables (gallery_items, news, activities, team members) may call an `is_staff()` security-definer helper; that function requires explicit `GRANT EXECUTE` to `anon`/`public` or public reads fail with 401 / code 42501 («permission denied for function is_staff») — this was hit and fixed; remember to grant execute on any RLS-referenced helper functions.
- Admin session: persistence + auto-renewal enabled; logout only manual or on broken session.
- Edge functions for member approval, member management, and profile update (incl. member_role) were deployed and verified.

## Open questions & assumptions

- Card visual generation and printing were tested at DB/logic level only — no real browser click-through test yet; needs manual verification via admin panel (الأعضاء ← الملف الكامل ← توليد البطاقة).
- Test data was cleaned up; assume no leftover test members/cards.
- Assume QR payload (membership number only) is the agreed format; confirm if more data should be encoded later.
- The `is_staff()` execute-grant fix was applied in DB but public pages not yet re-verified in the deployed preview (needs hard refresh / re-test of gallery, news, activities, about).
- Assume member_role changes should also affect downstream permissions/visibility (e.g. «من رئاسة النادي») — not yet confirmed.