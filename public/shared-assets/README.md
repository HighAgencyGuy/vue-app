# TicketApp — Multi-frontend Implementations

This repository contains **three** separate implementations of the same Ticket Management Web App:
- `react-app/` — React (Vite + React Router)
- `vue-app/` — Vue 3 (Vite + Vue Router + Pinia)
- `twig-app/` — PHP + Twig templates (simple PHP server)

Each implementation uses:
- Max width 1440px centered layout
- Wave SVG hero with decorative circles
- Landing page, Auth (login/signup), Dashboard, Ticket CRUD (Create, Read, Update, Delete)
- Authentication simulated via localStorage key: `ticketapp_session`
- Tickets stored in localStorage for each app
- Validation rules:
  - `title` required
  - `status` required and must be one of: `open`, `in_progress`, `closed`
  - optional fields validated for length where applicable

---

## Example test credentials
- Email: `test@ticketapp.local`
- Password: `Password123!`

---

## How to run
Each folder includes its own README with setup instructions. Choose which app you want to run and follow that folder's README.

---

## Shared assets
`shared-assets/` contains `wave.svg` and decorative circle SVG/CSS examples used by all implementations.

---
