# SkillDesk (Client)

SkillDesk connects learners with live, instructor-led workshops through seat management and online payments.

## Live Links & Repositories
- **Live Server URL:** https://skill-desk-server.vercel.app
- **Live Client URL:** https://skilldesk.netlify.app
- **Server Repository:** https://github.com/Eshtiaque/Skill-desk-server
- **Client Repository:** https://github.com/Eshtiaque/-Skill-desk-client

## Roles & Permissions

| Role | Permissions |
| --- | --- |
| Student | Browse and search workshops, book seats, pay online, and view or cancel their bookings. |
| Instructor | Create, view, update, and delete their own workshops; review student bookings and manage booking statuses. |
| Admin | Manage users and roles, block or unblock accounts, manage all workshops, and review payment records and revenue. |

## Login Credentials

You can explore **SkillDesk** using the accounts below or register a new student account from the Sign Up page.

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@gmail.com` | `admin@gmail.com` |
| **Instructor** | `instructor@gmail.com` | `instructor@gmail.com` |
| **Student** | `sajid@test.com` | `sajid@test.com` |

> **Note:** New users registered via email/password or Google Sign-In are automatically assigned the **`student`** role by the backend for security. Role-based access (Admin/Instructor/Student dashboards) is enforced using JWT and MongoDB.

## Key Features

- Email/password and Google sign-in using Firebase Authentication.
- Hybrid authentication: Firebase identity is synchronized with the Express API, which returns a JWT used for role-based API access (RBAC).
- Private dashboard routes with redirect-back-to-intended-page support after login.
- Server-backed workshop search, category filtering, sorting, and pagination.
- Full CRUD workflows for workshops and bookings, including booking creation, viewing, cancellation, and status updates through the API.
- Role-specific dashboard statistics based on workshop, booking, user, and payment data.
- Stripe Checkout sandbox flow with checkout creation and payment verification; booking statuses follow `pending` → `paid` → `approved` → `completed`, with `cancelled` as an alternate outcome.
- Responsive interface with loading, empty, and error states.

## Tech Stack

Versions/ranges below are from `package.json`.

| Technology | Version |
| --- | --- |
| Next.js | `16.5.3` |
| React | `19.3.1` |
| React DOM | `19.3.1` |
| Tailwind CSS | `4.3.3` |
| Tailwind Turbopack integration | `4.3.3` |
| Firebase | `^13.5.1` |
| Axios | `^1.23.0` |
| Lucide React | `^1.95.0` |
| React Hot Toast | `^2.6.1` |
| ESLint | `^10` |
| eslint-config-next | `16.5.3` |
| Babel React Compiler plugin | `1.0.0` |

## Token Storage Explanation

After Firebase sign-in, `AuthContext` sends the user's profile to the Express API at `/auth/sync`. When the response includes an Express JWT, this client stores it in browser `localStorage` under the exact key **`skilldesk_token`**. Logout and auth-sync failure remove that key.

The shared Axios client reads `skilldesk_token` from `localStorage` in its browser-side request interceptor and attaches it to API calls as `Authorization: Bearer <token>`. This keeps the client and Express API loosely coupled and works with separately deployed client and server origins (for example, Vercel and Render) without requiring a shared cookie domain.

**Security trade-off:** JavaScript can read `localStorage`, so an XSS vulnerability could expose the JWT. An `httpOnly`, `Secure`, appropriately `SameSite` cookie would prevent JavaScript access to the token, but needs coordinated cookie, CORS, and CSRF configuration between the separately hosted client and server. The current approach favors straightforward cross-origin API integration; protect it with strong XSS defenses and short-lived/revocable tokens.

## Key Design Decision & Why

**Hybrid Firebase Authentication + custom Express JWT for RBAC.** Firebase handles email/password and Google identity on the client. The client then synchronizes the authenticated profile with Express, which returns a separate JWT used for API requests. This separates identity-provider sign-in from application authorization: the Express API can apply SkillDesk roles (`student`, `instructor`, `admin`) to protected operations while retaining Firebase's supported sign-in methods.

## Local Setup & Environment Variables

### Prerequisites

- Node.js and npm
- Access to a SkillDesk Express API
- Firebase project credentials with the required sign-in providers enabled

### Run locally

1. Clone the client repository:

   ```bash
   git clone <CLIENT_REPOSITORY_URL>
   cd skilldesk-client
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create `.env.local` in the project root and fill in the values for your local API and Firebase project:

   ```dotenv
   NEXT_PUBLIC_API_URL=<API_BASE_URL>
   NEXT_PUBLIC_FIREBASE_API_KEY=<FIREBASE_API_KEY>
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=<FIREBASE_AUTH_DOMAIN>
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=<FIREBASE_PROJECT_ID>
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=<FIREBASE_STORAGE_BUCKET>
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=<FIREBASE_MESSAGING_SENDER_ID>
   NEXT_PUBLIC_FIREBASE_APP_ID=<FIREBASE_APP_ID>
   ```

   `NEXT_PUBLIC_API_URL` should point to the Express API base URL, including its API prefix. If omitted, the Axios client falls back to `http://localhost:5000/api`. The `NEXT_PUBLIC_FIREBASE_*` values are the Firebase web app configuration read by `src/lib/firebase.js`; do not commit `.env.local`.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Create and verify a production build:

   ```bash
   npm run build
   ```

   To serve the built app locally, run `npm start`.
