# CraveHub — Page-by-page design blueprint

Revision 1.0 | 2026-12-08 | Planning baseline; implementation not verified.

Source of truth: [approved homepage](../design/approved-homepage.webp), design-system.md and sitemap.md. No external UI generation phase. The approved composition must be compared side by side at implementation review. Logo: restrained chef hat + editorial wordmark; no final SVG supplied. The exact tokens and details in design-system.md are proposed implementation values, not separately approved artwork.

## Layout rules
Home: asymmetric split hero, ivory canvas, oversized editorial title left, realistic exploded burger right with olive background/depth as in reference. Keep search/ordering controls readable; no geolocation (address entered manually at checkout). Lime CTA, forest text, cinematic cards below. Food photo treatment realistic, no artificial neon glow or crowded stickers. Desktop center nav; mobile static/poster fallback. Footer oversized wordmark and text links only.
Explore: full-width search/chips, results cards 3–4 desktop, 2 tablet, 1 mobile; filter drawer, sorting. Restaurant cover wide cinematic; sticky category tabs with clear selected state and grid/list switch. Details split image/controls desktop, stacked mobile; quick modal same controls. Cart drawer right desktop/bottom or full-screen mobile, detailed cart line list and summary. Checkout left accordion and right sticky summary, stacked on mobile; order action visible without covering inputs. Order tracker horizontal desktop/vertical mobile, illustrations secondary to text.
Admin: light sidebar and white cards, grouped Catalog/Operations/Content/Insights; sticky topbar, responsive tables, charts with data equivalents. No dark sidebar, no cinematic 3D in admin. Auth and contact: short readable forms with explicit errors, no fake social sign-in.

## Screen contract
- **P01 Home:** Navbar; split cinematic hero with approved food composition and search; benefit strip; cuisine cards; featured restaurants; featured foods/offers; footer. Access: Public. Follow component and responsive rules; no new visual theme.
- **P02 Explore:** Heading/search; quick cuisine chips; advanced filters drawer; sort; restaurant and food tabs; results grid; empty/reset; footer. Access: Public. Follow component and responsive rules; no new visual theme.
- **P03 Restaurant menu:** Cover; name/rating/hours/fee; sticky category tabs; grid/list; food cards/quick modal; cart trigger. Access: Public. Follow component and responsive rules; no new visual theme.
- **P04 Food details:** Back link; cinematic photo; name/description/price; variant/add-ons/notes/quantity; add CTA; related food from same restaurant. Access: Public. Follow component and responsive rules; no new visual theme.
- **P05 Offers:** Editorial header; active restaurant/item offers and coupons; conditions; browse CTA; empty state. Access: Public. Follow component and responsive rules; no new visual theme.
- **P06 Cart:** Items and edit controls; restaurant name; coupon; totals; checkout CTA; empty browse link; drawer shortcut globally. Access: Public. Follow component and responsive rules; no new visual theme.
- **P07 Checkout:** Address accordion; contact; COD; review; sticky quote summary; place order; inline error/requote. Access: Customer. Follow component and responsive rules; no new visual theme.
- **P08 Customer login:** Brand; email/password; show/hide; validation; register link; return to safe local next. Access: Public. Follow component and responsive rules; no new visual theme.
- **P09 Customer registration:** Name/email/password/confirmation; terms-free academic form; login link; validation. Access: Public. Follow component and responsive rules; no new visual theme.
- **P10 Profile:** Profile edit; password change; saved addresses; orders/notifications links; logout. Access: Customer. Follow component and responsive rules; no new visual theme.
- **P11 Addresses:** Labelled address list; default indicator; add/edit/delete confirmation; return. Access: Customer. Follow component and responsive rules; no new visual theme.
- **P12 Order history:** Status/date cards; payment label; details, track, delivered reorder/rate; empty browse. Access: Customer. Follow component and responsive rules; no new visual theme.
- **P13 Order detail and tracking:** Status heading; six-stage tracker + timestamp history; illustration; order/address/COD summary; cancel if eligible; rating/reorder after delivery. Access: Customer. Follow component and responsive rules; no new visual theme.
- **P14 Notifications:** Unread/all list; mark read; order links; empty state. Access: Customer. Follow component and responsive rules; no new visual theme.
- **P15 About:** Editorial image and editable story; service information; explore link; footer. Access: Public. Follow component and responsive rules; no new visual theme.
- **P16 Contact:** Editable contacts; inquiry form; validation/success; footer. Access: Public. Follow component and responsive rules; no new visual theme.
- **P17 Admin login:** Light brand layout; email/password; throttling feedback; customer site link. Access: Public. Follow component and responsive rules; no new visual theme.
- **P18 Admin overview:** Collapsible light sidebar; topbar; date filters; KPIs; revenue chart; statuses; popular foods/restaurants; recent activity. Access: Admin. Follow component and responsive rules; no new visual theme.
- **P19 Restaurants:** Search/table; create/edit/archive; fee/hours/cuisines/availability; image upload. Access: Admin. Follow component and responsive rules; no new visual theme.
- **P20 Cuisines:** Search/table; create/edit/archive; assigned restaurants. Access: Admin. Follow component and responsive rules; no new visual theme.
- **P21 Menu categories:** Restaurant filter; category CRUD/archive; food counts. Access: Admin. Follow component and responsive rules; no new visual theme.
- **P22 Food management:** Restaurant/category filters; list; create/edit/archive; variants/add-ons/prices/images; availability. Access: Admin. Follow component and responsive rules; no new visual theme.
- **P23 Promotions:** Offer/coupon tabs; list; create/edit/deactivate; scope, dates, limits/discount fields. Access: Admin. Follow component and responsive rules; no new visual theme.
- **P24 Order management:** Search/status/date filters; order list; detail; legal progress/cancel and independent payment controls; audit history. Access: Admin. Follow component and responsive rules; no new visual theme.
- **P25 Customers:** Search/status; customer details and orders; activate/suspend confirmation. Access: Admin. Follow component and responsive rules; no new visual theme.
- **P26 Analytics:** Range filters; revenue/status charts; popular items, top restaurants; accessible data tables. Access: Admin. Follow component and responsive rules; no new visual theme.
- **P27 Content:** Banners, featured content, About/contact tabs; local image upload; preview; save. Access: Admin. Follow component and responsive rules; no new visual theme.
- **P28 Inquiries:** New/read/resolved filters; message detail; status action. Access: Admin. Follow component and responsive rules; no new visual theme.

## Visual review gates
Compare desktop homepage with reference, check 360/768/1440 layouts, inspect admin light palette, verify keyboard/modals/contrast, ensure footer CTA not filled; review actual 3D model in browser and fallback. No UI approved beyond the documented concept and decisions; implementation screenshots pending.
