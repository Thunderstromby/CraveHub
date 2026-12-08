# CraveHub — API contract

Revision 1.0 | 2026-12-08 | Planning baseline; implementation not verified.

Same origin `/api/v1/`; JSON UTF-8; Django sessions, CSRF header on unsafe methods (including guest cart/auth/contact). HTML forms may invoke same services directly. All IDs validated; no arbitrary resource dispatch: allowlisted admin resources restaurants, cuisines, categories, foods, variants, addons, item-offers, coupons, banners, featured-restaurants, featured-foods, site-content, inquiries; orders/customers read-only via list/detail and dedicated actions. No generic status/payment edits. Admin CRUD field names follow database.md; foreign IDs checked; immutable fields forbidden. Pagination default 20 max 100, stable sort by ID tie-breaker. Dates ISO 8601 UTC; amounts integer paisa. JSON success `{ "data": ... }`; list adds `meta` page/count; errors `{ "error": { "code": "INVALID_INPUT", "message": "...", "fields": {} } }`. 400 invalid, 401 unauthenticated, 403 forbidden/CSRF, 404 missing or non-owned, 409 state/cart/quote conflict, 429 throttle, 503 DB busy; no stack trace. HTML unauthorized safe redirects.

| Method | Path | Access | Input | Output | FR |
|---|---|---|---|---|---|
| GET | `/api/v1/restaurants/` | Public | q,cuisine,category,price_min,price_max,rating,offers,sort,page | Paginated restaurants | 01,02 |
| GET | `/api/v1/foods/` | Public | q,restaurant,category,price_min,price_max,sort,page | Paginated foods | 01,02 |
| GET | `/api/v1/restaurants/{slug}/` | Public | — | Hours, menu and rating | 01 |
| GET | `/api/v1/foods/{slug}/` | Public | — | Options and current prices | 05 |
| POST | `/api/v1/auth/register/` | Guest | name,email,password,confirmation | Customer/session | 03 |
| POST | `/api/v1/auth/login/` | Guest | email,password | Session + safe return | 03 |
| POST | `/api/v1/auth/logout/` | Authenticated | — | 204 | 03 |
| GET/PATCH | `/api/v1/me/` | Customer | name,email (PATCH) | Own profile | 03 |
| POST | `/api/v1/me/password/` | Customer | current,new,confirmation | 204 | 03 |
| GET/POST | `/api/v1/addresses/` | Customer | label,recipient,phone,address1,address2,city,postal,is_default | Address/list | 04 |
| PATCH/DELETE | `/api/v1/addresses/{id}/` | Owner | changed fields | Address/204 | 04 |
| GET | `/api/v1/cart/` | Guest/customer | — | Cart and quote | 06 |
| POST | `/api/v1/cart/lines/` | Guest/customer | food_id,variant_id,addon_ids,quantity,notes,confirm_replace | Updated cart or 409 | 05,06 |
| PATCH/DELETE | `/api/v1/cart/lines/{id}/` | Cart owner | quantity,options,notes | Updated cart | 06 |
| POST | `/api/v1/cart/coupon/` | Cart owner | code or null | Quote or validation | 07 |
| GET | `/api/v1/offers/` | Public | restaurant optional | Active offers | 07 |
| POST | `/api/v1/checkout/quote/` | Customer | address_id or address, coupon | Server quote fingerprint + totals | 08 |
| POST | `/api/v1/orders/` | Customer | quote fingerprint,address/contact, idempotency key | 201 order or existing 200 | 08 |
| GET | `/api/v1/orders/` | Customer | page,status | Own orders | 10 |
| GET | `/api/v1/orders/{uuid}/` | Owner | — | Snapshot + status events + payment | 09,10 |
| POST | `/api/v1/orders/{uuid}/cancel/` | Owner | reason,expected_status | Updated order | 09 |
| POST | `/api/v1/orders/{uuid}/reorder/` | Owner | confirm_partial,confirm_replace | Preview or updated cart | 10 |
| PUT | `/api/v1/orders/{uuid}/rating/` | Owner | stars | Rating | 12 |
| GET | `/api/v1/notifications/` | Customer | page,unread | Notifications + unread_count | 13 |
| POST | `/api/v1/notifications/{id}/read/` | Owner | — | 204 | 13 |
| POST | `/api/v1/contact/` | Public | name,email,subject,message | 201 receipt | 18 |
| POST | `/api/v1/manage/login/` | Guest | email,password | Admin session | 03 |
| GET/POST | `/api/v1/manage/{resource}/` | Admin | filters or validated create fields | List/create | 14,15,17,18 |
| GET/PATCH | `/api/v1/manage/{resource}/{id}/` | Admin | allowed edits or archive flag | Record | 14,15,17,18 |
| POST | `/api/v1/manage/orders/{uuid}/status/` | Admin | expected_status,next_status,reason | Updated order + event | 09,15 |
| POST | `/api/v1/manage/orders/{uuid}/payment/` | Admin | expected_payment_status,next_status | Updated payment + event | 11,15 |
| POST | `/api/v1/manage/customers/{id}/activation/` | Admin | is_active | Updated account | 15 |
| GET | `/api/v1/manage/analytics/` | Admin | from,to,group_by | Counts/revenue/series/rankings | 16 |
| POST | `/api/v1/manage/media/` | Admin | multipart image,alt | Local media ID | 17 |
| GET | `/health/` | Local | — | 200 basic status, no secrets | 21 |

## Critical contract examples
Cart line POST: `{"food_id":12,"variant_id":4,"addon_ids":[5],"quantity":2,"notes":"No onions","confirm_replace":false}`. Different restaurant returns 409 `CART_RESTAURANT_CONFLICT`; client asks before retry. Quote returns original_subtotal, item_discount, discounted_subtotal, coupon_discount, delivery_fee, payable, quote_fingerprint and validity flags. Checkout POST includes `Idempotency-Key` header; server recomputes quote, rejects stale fingerprint with 409 and refreshed quote, same key/same payload returns previous order. No client-submitted totals accepted. Order status payload `{"expected_status":"PLACED","next_status":"CONFIRMED"}`; unauthorized or invalid transition rejected. Polling read-only, no duplicate events. Payment confirmation never inferred from delivery. Media decoded and validated server-side. API schema is a planning contract; endpoint tests and exact serializer/form field limits created in implementation.
