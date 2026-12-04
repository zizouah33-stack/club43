# Project memory

## Product intent & audience

- Arabic-language membership management system for a club (نادي) — admin dashboard + member-facing views.
- Core flow: membership application form (17 fields) → admin approval → member profile + digital membership card generation.
- Audience: Arabic-speaking admins and club members; UI is RTL Arabic-first.

## Brand personality & voice

- Formal, official tone suited to institutional/club documents (بطاقة الانخراط، النظام الداخلي).
- Arabic labels and section headings; UI copy fully in Arabic.

## Visual design & UX direction

- Vite + React, JSX, Tailwind CSS, lucide-react icons; `@/` path alias for imports.
- Membership card is drawn on an official template image (`public/templates/بطاقة_الانخراط.jpeg`) with name, membership number, and QR code (QR encodes membership number only); output via PNG download or direct print.
- Admin profile page: 8 organized Arabic sections, "الملف الكامل" entry from members list, inline field editing with change logging, full print support; empty fields show «لم يتم تقديم هذه المعلومة».
- Membership classification shown in profile header: منخرط / عضو / عضو شرفي / من رئاسة النادي.

## Decisions, constraints & rationale

- All 17 application form fields copied to the member record on approval (personal info, contact, education/occupation, interests, motivation, guardian name/phone/consent, internal-rules acceptance, submission date, membership number).
- Card auto-created on approval as version 1, active; reactivation restores it without changing the membership number.
- Suspension (الإيقاف) and expulsion (الطرد) automatically invalidate the card.
- Security model: members read only their own card/history; admins read all; browser/client cannot directly mutate membership numbers, classifications, or version history (enforced in edge functions).
- Admin session: persistence + auto-renewal enabled; logout only manual or on broken session.
- Updated edge functions (member approval + member management) were deployed and verified.

## Open questions & assumptions

- Card visual generation and printing were tested at DB/logic level only — no real browser click-through test yet; needs manual verification via admin panel (الأعضاء ← الملف الكامل ← توليد البطاقة).
- Test data was cleaned up; assume no leftover test members/cards.
- Assume QR payload (membership number only) is the agreed format; confirm if more data should be encoded later.