# CraveHub — Physical database plan

Revision 1.0 | 2026-12-08 | Planning baseline; implementation not verified.

Django migrations are authoritative; SQL/seed scripts are future implementation tasks, not executable artifacts delivered here. SQLite, foreign keys enabled, UTC datetimes, integer paisa (BigIntegerField), UUID order identifier, integer surrogate PK elsewhere. All mutable domain records have created_at/updated_at; privileged changes logged. Use CHECK and UniqueConstraint, plus service checks for cross-table invariants. Archive referenced catalog; never hard-delete order history.

| Table/model | Fields (besides PK/timestamps) | Constraints/indexes |
|---|---|---|
| Account | email, name, password hash, role, is_active, last_login | unique normalized email; role CUSTOMER/ADMIN; Django auth model defined before first migration |
| Address | account FK, label, recipient, phone, address1, address2, city, postal optional, is_default | partial unique default per account; account index |
| Restaurant | name, slug, description, fee_paisa, active, manual_closed, image FK | unique slug, fee ≥0, active index |
| Cuisine | name, slug, active | unique slug/name |
| RestaurantCuisine | restaurant FK, cuisine FK | unique pair |
| RestaurantHours | restaurant FK, weekday, opens, closes, closed | unique restaurant/day; handle overnight and closed days |
| MenuCategory | restaurant FK, name, slug, sort_order, active | unique restaurant/slug |
| Food | restaurant FK, category FK, name, slug, description, base_paisa, available, active, image FK | slug unique; same restaurant as category; nonnegative; restaurant/category/active index |
| Variant | food FK, name, price_paisa, active | unique food/name; price ≥0 |
| AddOn | food FK, name, price_paisa, active | unique food/name; price ≥0 |
| ItemOffer | food FK, type, value, starts_at, ends_at, active | type FIXED/PERCENT; valid period/value; deterministic one active applicable offer per food |
| Coupon | restaurant FK, code, kind, value, min_paisa, starts_at, ends_at, active | normalized unique code; validity checks; min ≥0 |
| Cart | account nullable FK, guest_key nullable, restaurant nullable FK | exactly one owner; unique account or guest key |
| CartLine | cart FK, food FK, variant nullable FK, quantity, notes, fingerprint | unique cart/fingerprint; quantity 1–20; same restaurant and valid variant |
| CartLineAddOn | cart_line FK, addon FK | unique pair; same food |
| Order | uuid, account FK, restaurant FK, restaurant_name, address/contact snapshot, status, payment_status, original_subtotal, item_discount, coupon_discount, delivery_fee, payable, coupon_code_snapshot, paid_at nullable, idempotency_key, request_hash, cancelled_reason | unique uuid and account/key; nonnegative; status enum; account/created, restaurant/status, paid_at indexes; totals check |
| OrderLine | order FK, food nullable FK, variant nullable FK, name_snapshot, variant_snapshot, base_paisa, quantity, notes, extras_total, line_discount, line_total | positive qty; historical snapshots immutable |
| OrderLineAddOn | line FK, addon nullable FK, name_snapshot, price_paisa | immutable snapshot |
| StatusEvent | order FK, previous, next, actor FK nullable, reason, occurred_at | order/time index; append only |
| PaymentEvent | order FK, previous, next, actor FK, occurred_at | order/time; append only |
| Rating | order OneToOne, account FK, restaurant FK, stars | stars 1–5; ownership/delivery in service; restaurant index |
| Notification | account FK, status_event OneToOne, title, message, read_at nullable | account/read_at/date index |
| Media | file_path, mime, bytes, alt, owner FK | random safe unique path; max 5MB proposed |
| Banner | title, subtitle, image FK, target_path, active, sort_order | local safe target only |
| FeaturedRestaurant / FeaturedFood | restaurant/food FK, sort_order, active | unique target |
| SiteContent | unique key, plain_text/value | allowlisted keys about/contact |
| ContactInquiry | name,email,subject,message,status | new/read/resolved, status/date index |
| AuditEvent | actor nullable FK, entity_type, entity_id, action, sanitized metadata, occurred_at | entity/time index; append only |
| LoginAttempt | hashed identity/IP key, window_start, failures, blocked_until | unique key; expiry cleanup command |

Normalization: 3NF for current catalog, junctions for M:N; order snapshots intentionally denormalized for historical truth. Do not cascade delete orders on user/catalog deletion; suspend or archive. Address deletion does not alter snapshots. Use migrations, seed management command `seed_demo` with explicit reset confirmation, deterministic data and valid status sequences; 8 restaurants, 80 foods, 10 category records, 6 cuisines, 20 customers, 100 orders and one proposed demo admin. Generate local image references, verify all exist; no real names/addresses. Demo admin password supplied through environment/prompt, not source. Test migration up from empty, backup before migration, restore rehearsal. Mermaid ERD in data-requirements.md; this table is physical field plan, not a tested schema. SQLite transactions IMMEDIATE, short write lock; do not rely on select_for_update. Use conditional updates and unique constraints.
