# Frontend Phase 5–11 screens

These phases are implemented as a local frontend preview. Farmer profile, farm, field, crop and irrigation entries are stored per signed-in email in browser local storage. No server or database calls are made for those screens.

| Product area | Frontend state |
|---|---|
| Profile and onboarding | Editable profile and location fields; verified Telangana lists remain a later data integration. |
| Farm/field/crop management | Add farms and fields, choose one of the five initial crops and a season, and keep browser-local records. |
| Irrigation | Record date, volume in litres and method; list local history. The assessment action is disabled until a validated scientific service is connected. |
| Conservation | Separates baseline, actual use, potential savings and realized savings. Values that cannot be supported are shown as unavailable. |
| Community | Shows the 15-farmer privacy threshold and an unavailable state; no aggregate is fabricated. |
| Environment and maps | Weather, drought, groundwater and map cards are present with an unavailable coverage state pending verified providers and geography. |
| Water Advisor | Advisor screen is present and disabled until a real service contract can use verified context. |
| Notifications | Empty state is present pending an in-app notification service. |
| Administration | Restricted admin shell is present. Operational health, audit and account controls need server-side endpoints. |

The two-address check in `VITE_ALLOWED_EMAILS` runs in the browser only. Do not treat it as authorization. Exactly two accounts can be guaranteed only after Supabase identities and server-side role/access policies are provisioned.
