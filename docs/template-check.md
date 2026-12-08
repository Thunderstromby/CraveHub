# CraveHub — Template suitability check

Revision 1.1 | 2026-12-08 | Recommendation: original UI, generated page by page in Stitch.

## Constraints and evaluation
The approved homepage, design-system.md, design.md and sitemap.md are authoritative. Evaluate visual fidelity, support for 28 screens, customization/cart/COD states, light admin, responsive accessibility, exportability to Django templates, local assets and zero required paid runtime services.

| Candidate | License / export | Fit and decision |
|---|---|---|
| [HTML5 UP](https://html5up.net/) (Editorial family) | [CC BY 3.0](https://html5up.net/license); editable HTML/CSS/JS, attribution required | Editorial typography and responsive layouts are useful references; not a multi-restaurant storefront or admin system. Reject as foundation. |
| [Cruip free templates](https://cruip.com/free-templates/) (Simple Light) | [Source repository](https://github.com/cruip/tailwind-landing-page-template); React/Next.js source, review exact repository license and asset terms before reuse | Clean visual hierarchy; generic landing-page structure and incompatible framework assumptions. Reject as foundation. |
| [Framer marketplace](https://www.framer.com/marketplace/) | Template-specific license; [official HTML export guidance](https://www.framer.com/help/articles/can-i-export-my-website-to-html-and-self-host-it/) says native HTML export for self-hosting is unavailable | Visual inspiration only; unsuitable for locked local Django runtime. Reject as foundation. |

Public source descriptions and licensing guidance reviewed; no candidate downloaded, executed or visually audited in full. No template selected or approved. No third-party assets licensed by this document.

## Decision
Generate original screens in Stitch, one page per prompt. Attach `design/approved-homepage.webp` as the reference; reuse approved components from prior screens. Do not import a framework or alter architecture to match exported code. Preserve original exports, review licenses and replace remote resources with authorized local assets. The reference is approved; every generated screen still requires human review. If Stitch access/export is unavailable, report the blocker and use the approved blueprint for manual implementation only with owner approval.
