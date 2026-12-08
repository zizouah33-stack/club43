# Project memory

## Product intent & audience

- Official website of نادي المسار للعلوم والتكنولوجيا والسياحة — Arabic RTL club site with public pages (gallery معرض, news أخبار, activities أنشطة, about/team من نحن) plus admin dashboard and member-facing views.
- Core flow: membership application form (17 fields) → admin approval → member profile + digital membership card.
- Audience: Arabic-speaking admins, members, and public visitors.

## Brand personality & voice

- Formal, institutional Arabic tone; fully Arabic UI copy; no Emoji per established convention.

## Visual design & UX direction

- Vite + React, JSX, Tailwind, lucide-react icons; `@/` path alias; routing is centralized in the app file — new overlays/components added as standalone pieces in the general wrapper with route watching.
- Digital membership card drawn on official template image (`public/templates/بطاقة_الانخراط.jpeg`) with name, membership number, QR (membership number only); PNG download or print.
- Admin profile: 8 Arabic sections, «الملف الكامل» entry, inline editing with change logging, print support; empty fields show «لم يتم تقديم هذه المعلومة»; الصفة badge with «تعديل الصفة» editor (منخرط / عضو / عضو شرفي / من رئاسة النادي).
- Homepage popup ad system: sequential modals (competition poster → مبتكر platform poster), centered modal with dark overlay, close button (×), local poster images shown unmodified (no cropping/distortion, original aspect ratio), click-through links, smooth show/hide animations, responsive, non-blocking close. Suppressed on admin, login, and sensitive-form pages.

## Decisions, constraints & rationale

- All 17 application fields copied to member record on approval; card auto-created as version 1, active; reactivation preserves membership number; suspension (الإيقاف)/expulsion (الطرد) invalidate the card.
- `member_role` updatable only via secure admin service (verifies admin privileges); members cannot change own role.
- Security: members read only own card/history; admins read all; membership numbers/classifications/versions mutated only in edge functions.
- RLS gotcha: `is_staff()` security-definer helper used in public read policies requires explicit `GRANT EXECUTE` to `anon`/public, else 401 / 42501; grant execute on any RLS-referenced helpers.
- Admin session: persistence + auto-renewal; logout only manual or on broken session.
- Popup ads: `sessionStorage` flag prevents re-showing during the same visit; shown again on new session; only on homepage for visitors; posters are local files (no external image URLs or placeholders); must not affect load performance or other sections; homepage redesign not allowed.

## Open questions & assumptions

- Card generation/printing tested at DB/logic level only — needs manual browser verification (الأعضاء ← الملف الكامل ← توليد البطاقة).
- Assume QR payload (membership number only) is final; confirm if more data should be encoded.
- `is_staff()` grant fix applied but public pages not yet re-verified in deployed preview (re-test gallery, news, activities, about).
- Assume member_role changes should affect downstream permissions/visibility — unconfirmed.
- Popup ads: poster click-through behavior opens links in new tab or same tab — not confirmed; suppression rules beyond homepage/login/admin not yet specified.